import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { database, setup } from "../src/lib/admin/account.ts";

async function credentials() {
  if (!process.stdin.isTTY) {
    let raw = "";
    process.stdin.setEncoding("utf8");
    for await (const chunk of process.stdin) raw += chunk;
    return JSON.parse(raw.replace(/^\uFEFF/, ""));
  }
  let muted = false;
  const output = new Writable({
    write(chunk, encoding, done) {
      if (!muted) process.stdout.write(chunk);
      done();
    },
  });
  const prompt = createInterface({ input:process.stdin, output, terminal:true, historySize:0 });
  try {
    const email = await prompt.question("Correo del administrador: ");
    muted = true;
    process.stdout.write("Contraseña (15 a 128 caracteres, entrada oculta): ");
    const password = await prompt.question("");
    process.stdout.write("\nRepite la contraseña: ");
    const repeat = await prompt.question("");
    process.stdout.write("\n");
    if (repeat !== password) throw Error("Las contraseñas no coinciden.");
    return { email, password };
  } finally { prompt.close(); }
}

const db = database();
try {
  if (db.prepare("SELECT 1 FROM account").get()) throw Error("La cuenta única ya existe.");
  const { email, password } = await credentials();
  await setup(db, email, password);
  console.log("Cuenta creada. Abre /system e inicia sesión.");
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally { db.close(); }
