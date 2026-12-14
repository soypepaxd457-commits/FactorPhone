import assert from "node:assert/strict";
import { test } from "node:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Worker } from "node:worker_threads";
import { calculate, cancel, history, reserve, transact } from "../../src/lib/checkout/sandbox.ts";
import type { CatalogProduct } from "../../src/lib/catalog/view-model.ts";

const product: CatalogProduct = {
  name: "Prueba", mode: "sample", slug: "test", range: "MID", biography: "",
  brand: { name: "Demo", slug: "demo" }, image: null,
  variants: ["A", "B", "C"].map((sku, i) => ({
    sku, priceMinor: 10000 + i * 500, stockOnHand: i === 2 ? 0 : 1,
    color: null, condition: null, specification: null,
  })),
};
const lines = [{ sku: "A", quantity: 1 }];
test("El servidor calcula por variante y rechaza stock cero, duplicados y cantidades inválidas", () => {
  const quote = calculate(product, [...lines, { sku: "B", quantity: 1 }], "delivery");
  assert.equal(quote.total, 35500);
  assert.equal(quote.fiscal, false);
  assert.throws(() => calculate(product, [...lines, ...lines], "pickup"));
  assert.throws(() => calculate(product, [{ sku: "C", quantity: 1 }], "pickup"));
  assert.throws(() => calculate(product, [{ sku: "A", quantity: -1 }], "pickup"));
});
test("Precio manipulado, idempotencia, acceso ajeno, cancelación y vencimiento", () => {
  transact(":memory:", db => {
    const book = (key: string, total = 10000) => reserve(db, product, "one", key, lines, "pickup", total);
    assert.throws(() => book("x", 1));
    const order = book("x")[0];
    assert.equal(book("x")[0].id, order.id);
    assert.equal(history(db, "two").length, 0);
    assert.throws(() => cancel(db, "two", order.id));
    assert.throws(() => book("y"));
    assert.equal(cancel(db, "one", order.id)[0].status, "Cancelado");
    return book("y");
  });
  const dir = mkdtempSync(join(tmpdir(), "fp-expiry-"));
  try {
    const file = join(dir, "demo.db");
    transact(file, db => {
      reserve(db, product, "one", "x", lines, "pickup", 10000);
      db.exec("UPDATE orders SET expires=0");
      return [];
    });
    assert.equal(transact(file, db => history(db, "one"))[0].status, "Vencido");
    assert.equal(transact(file, db => reserve(db, product, "two", "y", lines, "pickup", 10000)).length, 1);
  } finally { rmSync(dir, { recursive: true }); }
});
test("Dos compradores concurrentes solo reservan una última unidad", async () => {
  const dir = mkdtempSync(join(tmpdir(), "fp-race-"));
  const moduleUrl = new URL("../../src/lib/checkout/sandbox.ts", import.meta.url).href;
  try {
    const attempts = await Promise.all(["one", "two"].map(owner => new Promise<boolean>((resolve,reject) => {
      const worker = new Worker(`
        const { parentPort, workerData } = require("node:worker_threads");
        const { moduleUrl, product, file, owner, lines } = workerData;
        import(moduleUrl).then(({reserve, transact}) => {
          try {
            transact(file, db => reserve(db, product, owner, "x", lines, "pickup", 10000));
            parentPort.postMessage(true);
          } catch (error) {
            if (!error.message.includes("reservadas")) throw error;
            parentPort.postMessage(false);
          }
        });
      `, { eval:true, workerData:{ owner, product, moduleUrl, file:join(dir,"demo.db"), lines } });
      worker.once("message",resolve);
      worker.once("error",reject);
    })));
    assert.equal(attempts.filter(Boolean).length,1);
  } finally { rmSync(dir, {recursive:true}); }
});
