import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { join } from "node:path";

const digest = (value: string) => createHash("sha256").update(value).digest("hex");
const secret = () => randomBytes(32).toString("hex");

export function database() {
  const dir = process.env.FP_ADMIN_DIR || ".factor-phone";
  mkdirSync(dir, { recursive: true });
  const db = new DatabaseSync(join(dir, "admin.sqlite"));
  db.exec(`PRAGMA busy_timeout=4000;
    CREATE TABLE IF NOT EXISTS account (
      id INTEGER PRIMARY KEY CHECK(id=1), email TEXT UNIQUE NOT NULL,
      salt TEXT NOT NULL, password TEXT NOT NULL, attempts INTEGER DEFAULT 0, until_ms INTEGER DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS identities (
      provider TEXT NOT NULL, subject TEXT NOT NULL, account_id INTEGER REFERENCES account(id),
      PRIMARY KEY(provider,subject), UNIQUE(provider,account_id)
    );
    CREATE TABLE IF NOT EXISTS access (
      hash TEXT PRIMARY KEY, role TEXT CHECK(role IN ('admin','agent')), expires INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS changes (
      id INTEGER PRIMARY KEY, sku TEXT NOT NULL, actor TEXT NOT NULL, created INTEGER NOT NULL,
      previous TEXT NOT NULL, record TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS draft_products (sku TEXT PRIMARY KEY, product TEXT NOT NULL);
    CREATE INDEX IF NOT EXISTS changes_by_sku ON changes(sku,id);`);
  return db;
}

function derive(password: string, salt: string) {
  return new Promise<Buffer>((resolve, reject) => {
    scrypt(password, salt, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 },
      (error, key) => error ? reject(error) : resolve(key));
  });
}

export async function setup(db: DatabaseSync, email: string, password: string) {
  email = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || password.trim().length < 15 || password.length > 128)
    throw Error("Usa un correo válido y una contraseña de 15 a 128 caracteres.");
  const salt = secret();
  const key = await derive(password, salt);
  db.exec("BEGIN IMMEDIATE");
  try {
    if (db.prepare("SELECT id FROM account").get()) throw Error("La cuenta única ya existe.");
    db.prepare("INSERT INTO account(id,email,salt,password) VALUES(1,?,?,?)").run(email, salt, key.toString("hex"));
    db.prepare("INSERT INTO identities VALUES('local',?,1)").run(email);
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

export function issue(db: DatabaseSync, role: "admin" | "agent") {
  const token = secret();
  const expires = Date.now() + 3600000;
  db.prepare("DELETE FROM access WHERE expires<=? OR role=?").run(Date.now(), role);
  db.prepare("INSERT INTO access VALUES(?,?,?)").run(digest(token), role, expires);
  return token;
}

export async function login(db: DatabaseSync, email: string, password: string) {
  const account = db.prepare("SELECT * FROM account WHERE id=1").get();
  if (!account || Number(account.until_ms) > Date.now() || password.length > 128) return null;
  const key = await derive(password, String(account.salt));
  if (!timingSafeEqual(key, Buffer.from(String(account.password), "hex")) || account.email !== email.trim().toLowerCase()) {
    db.prepare(`UPDATE account SET attempts=(attempts+1)%5,
      until_ms=CASE WHEN attempts>=4 THEN ? ELSE until_ms END`).run(Date.now()+300000);
    return null;
  }
  db.exec("UPDATE account SET attempts=0,until_ms=0");
  return issue(db, "admin");
}

export function authorized(db: DatabaseSync, token: string, role: "admin" | "agent") {
  return !!token && !!db.prepare("SELECT 1 FROM access WHERE hash=? AND role=? AND expires>?")
    .get(digest(token), role, Date.now());
}
