import assert from "node:assert/strict";
import test from "node:test";
import { summarizeDevice, visibleComparisonRows } from "../../src/lib/catalog/comparison.ts";
import {
  changeSelection, emptySelections, readSelections, selectionRef, variantHref, type SelectionRef,
} from "../../src/lib/catalog/selections.ts";
import type { CatalogProduct, CatalogVariant } from "../../src/lib/catalog/view-model.ts";

const refs: SelectionRef[] = ["A-128", "A-256", "B-128", "C-128"].map((sku) => ({ path: "/demo/celulares/xiaomi/modelo", sku }));

test("comparación acepta tres variantes distintas, evita duplicados y bloquea la cuarta", () => {
  const one = changeSelection(emptySelections,"compare",refs[0]).state;
  assert.equal(one.compare.length,1);
  assert.equal(changeSelection(one,"compare",refs[0]).state,one);
  const two = changeSelection(one,"compare",refs[1]).state;
  assert.equal(two.compare.length,2);
  const three = changeSelection(two,"compare",refs[2]).state;
  assert.equal(three.compare.length,3);
  assert.deepEqual(changeSelection(three,"compare",refs[3]),{ state:three, full:true });
  const afterRemoval = changeSelection(three,"compare",refs[1],true).state;
  assert.deepEqual(changeSelection(afterRemoval,"compare",refs[3]).state.compare,[refs[0],refs[2],refs[3]]);
});

test("favoritos conserva una ficha por modelo y no altera el comparador", () => {
  const withBoth = changeSelection(changeSelection(emptySelections,"compare",refs[0]).state,"favorites",refs[0]).state;
  assert.equal(changeSelection(withBoth,"favorites",refs[1]).state,withBoth);
  assert.deepEqual(readSelections(JSON.stringify(withBoth)),withBoth);
  const after = changeSelection(withBoth,"favorites",refs[1],true).state;
  assert.equal(after.favorites.length,0);
  assert.deepEqual(after.compare, [refs[0]]);
});

test("restauración del navegador elimina referencias inválidas y limita la comparación", () => {
  const raw = JSON.stringify({ compare: [refs[0],refs[0],{path:"//example.test/demo",sku:"A"},...refs.slice(1)], favorites: [refs[0],refs[1]] });
  assert.deepEqual(readSelections(raw), { compare:refs.slice(0,3), favorites:[refs[0]] });
  assert.deepEqual(readSelections("{"),emptySelections);
  assert.equal(selectionRef({ path:"/celulares/xiaomi/../modelo",sku:"A" }),null);
  assert.equal(variantHref(refs[1]),"/demo/celulares/xiaomi/modelo?variante=A-256");
});

test("ocultar iguales conserva desconocidos y diferencias entre variantes", () => {
  const variant: CatalogVariant = { sku:"A-128",color:"Gris",condition:"NEW",priceMinor:1_250_000,stockOnHand:2,
    specification: { processor:"Pendiente de verificación",physicalRamGb:6,storageGb:128,sourceUrl:"https://example.test/spec",
      verifiedAt:null,details:{ bateria:"5000 mAh", gpu:"No especificado" } } };
  const product: CatalogProduct = { slug:"modelo",name:"Muestra",brand:{slug:"xiaomi",name:"Xiaomi"},
    range:"MID",biography:"",mode:"sample",image:null,variants:[variant] };
  const a=summarizeDevice(product,variant,refs[0]);
  const b=summarizeDevice(product,{...variant,sku:"A-256",priceMinor:1_480_000,stockOnHand:0,
    specification: variant.specification && { ...variant.specification,storageGb:256 }},refs[1]);
  assert.equal(a.values.ram,"6 GB");
  assert.equal(a.values.processor,undefined);
  assert.equal(a.values.gpu,undefined);
  assert.equal(a.values.stock,"Disponible en la prueba");
  assert.equal(b.values.stock,"Agotado en la prueba");
  const kept=visibleComparisonRows([a,b],true).map(([,key])=>key);
  for (const key of ["processor","storage","antutu","price","stock"] as const) assert.ok(kept.includes(key));
  for (const key of ["ram","bateria"] as const) assert.ok(!kept.includes(key));
  assert.equal(visibleComparisonRows([a],true).length,visibleComparisonRows([a],false).length);
});
