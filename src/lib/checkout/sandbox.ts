import { DatabaseSync } from "node:sqlite";
import { createHash, randomUUID } from "node:crypto";
import type { CatalogProduct } from "../catalog/view-model.ts";

export type Item = { sku: string; quantity: number };
export type Delivery = "pickup" | "delivery";
export type Receipt = {
  id: string;
  expires: number;
  status: "Reservado" | "Cancelado" | "Vencido";
  quote: ReturnType<typeof calculate>;
};

export function calculate(product: CatalogProduct, input: Item[], delivery: Delivery) {
  if (product.mode !== "sample" || !Array.isArray(input) || !input.length || input.length > product.variants.length ||
      !["pickup", "delivery"].includes(delivery)) throw Error("Selección inválida.");
  const seen = new Set<string>();
  const lines = input.map(({ sku, quantity }) => {
    const variant = product.variants.find(v => v.sku === sku);
    if (!variant?.priceMinor || seen.has(sku) || !Number.isSafeInteger(quantity) || quantity < 1 ||
        quantity > (variant.stockOnHand ?? 0)) throw Error("Revisa la variante y las unidades disponibles.");
    seen.add(sku);
    return { sku, quantity, unit: variant.priceMinor, amount: quantity * variant.priceMinor };
  });
  const subtotal = lines.reduce((sum, line) => sum + line.amount, 0);
  const shipping = delivery === "delivery" ? 15000 : 0;
  return { lines, delivery, subtotal, shipping, tax: 0, discount: 0, total: subtotal + shipping,
    currency: "DOP", fiscal: false, payment: "Pendiente de simulación" };
}

export function transact(path: string, operation: (db: DatabaseSync) => Receipt[]) {
  const db = new DatabaseSync(path);
  try {
    db.exec(`PRAGMA busy_timeout=4000;
      CREATE TABLE IF NOT EXISTS orders (
        id TEXT PRIMARY KEY, owner TEXT NOT NULL, request TEXT NOT NULL,
        expires INTEGER NOT NULL, status TEXT NOT NULL, snapshot TEXT NOT NULL,
        UNIQUE(owner,request)
      );
      BEGIN IMMEDIATE;`);
    db.prepare("UPDATE orders SET status='Vencido' WHERE status='Reservado' AND expires<=?").run(Date.now());
    const result = operation(db);
    db.exec("COMMIT");
    return result;
  } finally {
    db.close();
  }
}

export function ownerHash(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export function history(db: DatabaseSync, owner: string): Receipt[] {
  return db.prepare("SELECT id,expires,status,snapshot FROM orders WHERE owner=? ORDER BY rowid DESC LIMIT 10")
    .all(owner).map(row => ({
      id: String(row.id), expires: Number(row.expires), status: row.status as Receipt["status"],
      quote: JSON.parse(String(row.snapshot)),
    }));
}

export function cancel(db: DatabaseSync, owner: string, id: string) {
  const result = db.prepare("UPDATE orders SET status='Cancelado' WHERE id=? AND owner=? AND status='Reservado'").run(id, owner);
  if (!result.changes) throw Error("Reserva no disponible.");
  return history(db, owner);
}

export function reserve(db: DatabaseSync, product: CatalogProduct, owner: string, request: string,
  items: Item[], delivery: Delivery, expected: number) {
  const quote = calculate(product, items, delivery);
  const snapshot = JSON.stringify(quote);
  const old = db.prepare("SELECT snapshot FROM orders WHERE owner=? AND request=?").get(owner, request);
  if (old) {
    if (old.snapshot !== snapshot) throw Error("Revisa el pedido antes de confirmar.");
    return history(db, owner);
  }
  if (expected !== quote.total) throw Error("El total cambió. Vuelve a revisar el carrito.");
  const active = db.prepare("SELECT snapshot FROM orders WHERE status='Reservado'").all();
  for (const line of quote.lines) {
    const held = active.reduce((sum, row) => {
      const order: Receipt["quote"] = JSON.parse(String(row.snapshot));
      return sum + (order.lines.find(item => item.sku === line.sku)?.quantity ?? 0);
    }, 0);
    const stock = product.variants.find(v => v.sku === line.sku)?.stockOnHand ?? 0;
    if (held + line.quantity > stock) throw Error("Ya hay unidades reservadas. Reduce la cantidad o espera a que venza la reserva.");
  }
  db.prepare("INSERT INTO orders VALUES(?,?,?,?,?,?)").run(randomUUID(), owner, request,
    Date.now() + 15 * 60_000, "Reservado", snapshot);
  return history(db, owner);
}
