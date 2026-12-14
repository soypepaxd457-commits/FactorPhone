import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { assertLocalDatabase } from "../../src/lib/catalog/demo-guard.ts";
import { parseCatalogDrafts } from "../../src/lib/catalog/drafts.ts";
import { parseDopMinor } from "../../src/lib/money.ts";

const fixtureUrl = new URL("../../catalogo/50_modelos_borrador/catalogo_borrador.json", import.meta.url);
const source = JSON.parse(readFileSync(fixtureUrl, "utf8"));

test("DOP se conserva exactamente en centavos", () => {
  assert.equal(parseDopMinor("0"), 0);
  assert.equal(parseDopMinor("0.01"), 1);
  assert.equal(parseDopMinor("98.9"), 9890);
  assert.equal(parseDopMinor("9894.50"), 989450);
  assert.equal(parseDopMinor("21474836.47"), 2147483647);
});

test("DOP rechaza entradas ambiguas, negativas y fuera de rango", () => {
  for (const input of ["", "-1.00", "1e3", "1,10", "1.001", "3\n", " 10", "21474836.48"]) {
    assert.throws(() => parseDopMinor(input), RangeError);
  }
});

test("normaliza los 50 borradores y conserva prémium dentro de alta", () => {
  const drafts = parseCatalogDrafts(source);
  assert.equal(drafts.length, 50);
  assert.equal(new Set(drafts.map((draft) => draft.sku)).size, 50);
  assert.equal(drafts.filter((draft) => draft.range === "HIGH").length, 20);
  assert.equal(drafts.filter((draft) => draft.sourceSegment === "Gama premium" && draft.range === "HIGH").length, 10);
  for (const draft of drafts) {
    assert.match(draft.sku, /^DEMO-\d{2}-\d{2}$/);
    for (const field of ["priceMinor", "stockOnHand", "availability", "photoUrl", "published"]) {
      assert.equal(Object.hasOwn(draft, field), false);
    }
  }
});

test("el importador rechaza IDs repetidos y registros comerciales", () => {
  assert.throws(() => parseCatalogDrafts([source[0], source[0]]), /repetido/);
  assert.throws(() => parseCatalogDrafts([{ ...source[0], publicar: true }]), /borrador/);
  assert.throws(() => parseCatalogDrafts([{ ...source[0], disponibilidad: "en stock" }]), /borrador/);
});

test("demo y pruebas usan bases locales distintas y rechazan destinos ambiguos", () => {
  const local = "postgresql://localhost:5432/factor_phone_demo";
  assert.equal(assertLocalDatabase(local, "demo"), local);
  assert.throws(() => assertLocalDatabase(local, "test"), /local/);
  for (const url of [
    undefined,
    "postgresql://database.example/factor_phone_demo",
    "postgresql://localhost/factor_phone",
    "postgresql://localhost/factor_phone_demo?host=database.example",
    "https://localhost/factor_phone_demo",
  ]) {
    assert.throws(() => assertLocalDatabase(url, "demo"), /local/);
  }
});
