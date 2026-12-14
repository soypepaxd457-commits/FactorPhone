import assert from "node:assert/strict";
import test from "node:test";
import {
  catalogSuggestions, catalogUrl, isActiveOffer, parseCatalogQuery, safeCatalogBack, searchCatalog, suggestionKey,
} from "../../src/lib/catalog/search.ts";
import type { CatalogProduct, CatalogVariant } from "../../src/lib/catalog/view-model.ts";

const now = Date.parse("2026-12-12T15:00:00Z");
const phone: CatalogProduct = {
  slug: "galaxy-a56", name: "Galaxy A56 5G", brand: { slug: "samsung", name: "Samsung" },
  range: "MID", biography: "", mode: "published", image: null,
  variants: [
    { sku: "A", color: null, condition: "NEW", priceMinor: 1_250_000, stockOnHand: 2, specification: null },
    { sku: "B", color: null, condition: "USED", priceMinor: 1_000_000, stockOnHand: 0, specification: null },
  ],
};
const other: CatalogProduct = { ...phone, slug: "moto", name: "Teléfono Órbita", range: "HIGH",
  brand: { slug: "motorola", name: "Motorola" }, variants: [{ ...phone.variants[0], priceMinor: null }] };

test("la primera letra sugiere Samsung y el modelo parcial encuentra el Galaxy", () => {
  assert.deepEqual(catalogSuggestions([phone, other], "S")[0], { label: "Samsung", value: "Samsung", kind: "Marca" });
  assert.equal(catalogSuggestions([phone,other], "a56")[0]?.label, "Samsung Galaxy A56 5G");
  assert.equal(catalogSuggestions([phone,other], "  ORBITA  ")[0]?.label, "Motorola Teléfono Órbita");
  assert.equal(catalogSuggestions([phone,other], "???").length, 0);
});

test("las flechas y Enter eligen una sugerencia y Escape cierra la lista", () => {
  const items = catalogSuggestions([phone,other], "S");
  assert.deepEqual(suggestionKey("ArrowDown", -1, items), { kind:"move", index:0 });
  assert.deepEqual(suggestionKey("Enter", 0, items), { kind:"submit", value:"Samsung" });
  assert.deepEqual(suggestionKey("ArrowUp", 0, items), { kind:"move", index:items.length - 1 });
  assert.deepEqual(suggestionKey("Escape", 0, items), { kind:"close" });
  assert.equal(suggestionKey("Enter", -1, items), undefined);
});

test("intersección e importes límite se aplican a la misma variante", () => {
  const filters = parseCatalogQuery({ q:"samsung a56", marca:["samsung", "motorola"], gama:"media", min:"12500", max:"12500,00", condicion:"nuevo", stock:"disponible" });
  assert.equal(searchCatalog([phone,other],filters).results[0]?.variant?.sku, "A");
  assert.equal(searchCatalog([phone],parseCatalogQuery({ max:"11000", stock:"disponible" })).total, 0);
  assert.equal(searchCatalog([phone],parseCatalogQuery({ max:"10000", condicion:"usado", stock:"agotado" })).results[0]?.variant?.sku, "B");
  assert.equal(searchCatalog([other],parseCatalogQuery({ min:"0" })).total, 0);
});

test("presupuesto invertido, monto inválido y cero resultados conservan el estado", () => {
  const inverted = parseCatalogQuery({ min:"9000", max:"5000" });
  assert.match(inverted.error, /mínimo/);
  assert.equal(searchCatalog([phone],inverted).total, 0);
  assert.match(parseCatalogQuery({ min:"10000.001" }).error, /montos/);
  const noMatch = parseCatalogQuery({ q:" inexistente ", marca:["samsung","motorola","samsung"] });
  assert.equal(searchCatalog([phone],noMatch).total, 0);
  assert.equal(catalogUrl(noMatch,2), "/celulares?q=inexistente&pagina=2&marca=motorola&marca=samsung");
  assert.equal(safeCatalogBack(catalogUrl(noMatch,2)), catalogUrl(noMatch,2));
  assert.equal(safeCatalogBack("//example.test/celulares"), "/celulares");
});

test("paginación limita a 12 y el orden conserva los precios desconocidos al final", () => {
  const devices = Array.from({length: 27}, (_,index): CatalogProduct => ({
    ...phone, slug:`equipo-${index}`, name:`Equipo ${index}`,
  }));
  const results = searchCatalog(devices, parseCatalogQuery({ pagina:"2" }));
  assert.equal(results.total,27);
  assert.equal(results.pages,3);
  assert.equal(results.results.length,12);
  assert.equal(results.results[0]?.product.name,"Equipo 12");
  assert.equal(searchCatalog(devices,parseCatalogQuery({pagina:"99"})).page,3);
  for (const orden of ["menor-precio","mayor-precio"]) {
    assert.equal(searchCatalog([other,phone],parseCatalogQuery({orden})).results.at(-1)?.product.slug,"moto");
  }
});

test("Ofertas excluye borradores, importes desactualizados, falta de evidencia y vigencias inválidas", () => {
  const valid: CatalogVariant = { ...phone.variants[0], promotion: {
    offerPriceMinor: 1_250_000, previousPriceMinor: 1_450_000, evidence: "Registro de prueba",
    startsAt: "2026-12-12T12:00:00Z", endsAt: "2026-12-13T12:00:00Z", verifiedAt: "2026-12-11T12:00:00Z",
  }};
  assert.equal(isActiveOffer(valid,now),true);
  const p = valid.promotion!;
  for (const v of [
    { ...valid, promotion:null }, { ...valid, stockOnHand:0 }, { ...valid, priceMinor:1 },
    { ...valid, promotion:{...p,evidence:" "} }, { ...valid, promotion:{...p,previousPriceMinor:1} },
    { ...valid, promotion:{...p,startsAt:"2026-12-14T12:00:00Z"} },
    { ...valid, promotion:{...p,endsAt:"2026-12-12T15:00:00Z"} },
    { ...valid, promotion:{...p,verifiedAt:"2026-12-14T12:00:00Z"} },
  ]) assert.equal(isActiveOffer(v,now),false);
  const live = {...phone,variants:[valid]};
  const draft = {...live, slug:"borrador", mode:"draft" as const};
  const hits = searchCatalog([live,draft],parseCatalogQuery({},true),now);
  assert.equal(hits.total,1);
  assert.equal(hits.results[0]?.product.mode,"published");
});
