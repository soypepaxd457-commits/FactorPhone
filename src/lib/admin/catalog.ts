import type { DatabaseSync } from "node:sqlite";
import { randomUUID } from "node:crypto";
import { slugify } from "../catalog/drafts.ts";
import { technicalGroups } from "../catalog/comparison.ts";
import { rangeLabel, type CatalogProduct } from "../catalog/view-model.ts";
import { parseDopMinor } from "../money.ts";
import { database } from "./account.ts";

export function fields(product: CatalogProduct) {
  const variant = product.variants[0];
  const spec = variant.specification!;
  return {
    name: product.name, brand: product.brand.name, range: product.range, biography: product.biography,
    price: variant.priceMinor === null ? "" : (variant.priceMinor/100).toFixed(2),
    stock: variant.stockOnHand, color: variant.color ?? "", processor: spec.processor ?? "",
    ram: spec.physicalRamGb, storage: spec.storageGb, hidden: false,
    score: spec.antutu?.score ?? null, version: spec.antutu?.version ?? "", source: spec.antutu?.sourceUrl ?? "",
    details: spec.details,
  };
}
export type Fields = ReturnType<typeof fields>;
export type Entry = { sku: string; revision: number; data: Fields; image: string };

function listedProducts(db: DatabaseSync, originals: CatalogProduct[]) {
  const added = db.prepare("SELECT product FROM draft_products ORDER BY rowid").all()
    .map(row => JSON.parse(String(row.product)) as CatalogProduct);
  return [...originals,...added];
}

export function entries(db: DatabaseSync, products: CatalogProduct[]): Entry[] {
  return entriesFor(db,listedProducts(db,products));
}

function entriesFor(db: DatabaseSync, products: CatalogProduct[]): Entry[] {
  const latest = db.prepare("SELECT id,sku,record FROM changes WHERE id IN (SELECT MAX(id) FROM changes GROUP BY sku)").all();
  const bySku = new Map(latest.map(row => [row.sku, row]));
  return products.map(product => {
    const sku = product.variants[0].sku;
    const row = bySku.get(sku);
    return { sku, revision: Number(row?.id ?? 0), image: product.image?.src ?? "",
      data: row ? JSON.parse(String(row.record)) as Fields : fields(product) };
  });
}

function validate(data: Fields) {
  for (const value of [data.name, data.brand, data.color, data.processor, data.version, data.source, data.biography]) {
    if (typeof value !== "string" || value.length > 1000) throw Error("Texto inválido.");
  }
  if (!data.name.trim() || !data.brand.trim() || data.name.length > 120 || data.brand.length > 60 ||
      !Object.hasOwn(rangeLabel, data.range) || typeof data.hidden !== "boolean") throw Error("Revisa marca, nombre y gama.");
  if (typeof data.price !== "string" || (data.price && parseDopMinor(data.price) <= 0)) throw Error("Precio inválido.");
  for (const number of [data.ram, data.storage, data.stock, data.score]) {
    if (number !== null && (!Number.isSafeInteger(number) || number < 0 || number > 99999999)) throw Error("Cantidad inválida.");
  }
  if (data.ram === 0 || data.storage === 0 || data.score === 0) throw Error("Capacidad o puntuación inválida.");
  if (data.score && (!/^v?\d{1,2}(\.\d{1,3}){0,2}$/i.test(data.version) || URL.parse(data.source)?.protocol !== "https:"))
    throw Error("AnTuTu requiere versión y enlace HTTPS.");
  if (!data.details || typeof data.details !== "object" || Array.isArray(data.details) ||
    Object.entries(data.details).some(([key,value]) => !technicalGroups.some(([,id]) => key === id)
      || typeof value !== "string" || value.length > 250)) throw Error("Ficha técnica inválida.");
}

export function update(db: DatabaseSync, products: CatalogProduct[], actor: "admin" | "agent",
  sku: string, revision: number, patch: Partial<Fields>, replaceDetails = false) {
  db.exec("BEGIN IMMEDIATE");
  try {
    const current = entries(db,products).find(entry => entry.sku === sku);
    if (!current || current.revision !== revision) throw Error("Recarga el catálogo. La versión cambió.");
    if (!patch || typeof patch !== "object" || !Object.keys(patch).length ||
      Object.keys(patch).some(key => !Object.hasOwn(current.data,key) || (actor === "agent" &&
        !["price","stock","processor","ram","storage","color","details"].includes(key)))) throw Error("Campo no permitido.");
    const data = { ...current.data, ...patch };
    if (patch.details && !replaceDetails) data.details = { ...current.data.details, ...patch.details };
    validate(data);
    if (data.price) data.price = (parseDopMinor(data.price)/100).toFixed(2);
    const result = db.prepare("INSERT INTO changes(sku,actor,created,previous,record) VALUES(?,?,?,?,?)")
      .run(sku, actor, Date.now(), JSON.stringify(current.data), JSON.stringify(data));
    db.exec("COMMIT");
    return { ...current, data, revision:Number(result.lastInsertRowid) };
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

export function applyCatalog(products: CatalogProduct[]) {
  const db = database();
  try {
    const all = listedProducts(db,products);
    const list = entriesFor(db,all);
    return all.filter((product,i) => {
      const { data, revision } = list[i];
      if (!revision) return true;
      if (data.hidden) return false;
      const variant = product.variants[0];
      product.name = data.name;
      product.brand.name = data.brand;
      product.biography = data.biography;
      product.range = data.range;
      if (product.image) product.image.alt = data.brand + " " + data.name;
      variant.priceMinor = data.price ? parseDopMinor(data.price) : null;
      variant.stockOnHand = data.stock;
      variant.color = data.color || null;
      const spec = variant.specification!;
      spec.processor = data.processor || null;
      spec.storageGb = data.storage;
      spec.physicalRamGb = data.ram;
      spec.details = data.details;
      spec.antutu = data.score ? { score:data.score, version:"v"+data.version.replace(/^v/i,""), sourceUrl:data.source } : undefined;
      return true;
    });
  } finally { db.close(); }
}

export function createDraft(db: DatabaseSync, originals: CatalogProduct[], input: {
  name: unknown; brand: unknown; range: unknown; copy?: unknown;
}) {
  const source = input.copy !== undefined ? entries(db,originals).find(entry => entry.sku === input.copy) : undefined;
  if (input.copy !== undefined && !source) throw Error("Revisa el producto de origen.");
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const brand = source?.data.brand ?? (typeof input.brand === "string" ? input.brand.trim() : "");
  const range = source?.data.range ?? input.range;
  if (name.length > 120 || brand.length > 60 || typeof range !== "string" ||
      !Object.hasOwn(rangeLabel,range)) throw Error("Revisa marca, nombre y gama.");
  const modelSlug = slugify(name);
  const brandSlug = slugify(brand);
  if (!modelSlug || !brandSlug) throw Error("Revisa marca, nombre y gama.");
  const id = randomUUID().replaceAll("-","").toUpperCase();
  const sku = "LOCAL-"+id;
  const product: CatalogProduct = {
    name,brand:{name:brand,slug:brandSlug.slice(0,120)},slug:"local-"+id.toLowerCase()+"-"+modelSlug.slice(0,120),
    range:range as CatalogProduct["range"],mode:"draft",biography:source?.data.biography ?? "",image:null,
    variants:[{sku,priceMinor:null,stockOnHand:null,color:source?.data.color || null,condition:null,
      specification:{processor:source?.data.processor || null,physicalRamGb:source?.data.ram ?? null,
        storageGb:source?.data.storage ?? null,sourceUrl:null,verifiedAt:null,details:source?.data.details ?? {}}}],
  };
  db.exec("BEGIN IMMEDIATE");
  try {
    db.prepare("INSERT INTO draft_products(sku,product) VALUES(?,?)").run(sku,JSON.stringify(product));
    db.prepare("INSERT INTO changes(sku,actor,created,previous,record) VALUES(?,?,?,?,?)")
      .run(sku,"admin",Date.now(),"{}",JSON.stringify({...fields(product),hidden:true}));
    db.exec("COMMIT");
    return {sku};
  } catch(error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

export function adjustStock(db: DatabaseSync, products: CatalogProduct[], sku: string, revision: number, delta: unknown) {
  const current = entries(db,products).find(entry => entry.sku === sku);
  if (!current || current.revision !== revision) throw Error("Recarga el catálogo. La versión cambió.");
  if (current.data.stock === null) throw Error("Cantidad inicial pendiente. Guarda primero el stock contado.");
  if (typeof delta !== "number" || !Number.isSafeInteger(delta) || !delta) throw Error("Cantidad de ajuste inválida.");
  return update(db,products,"admin",sku,revision,{stock:current.data.stock+delta});
}

export function revertChange(db: DatabaseSync, products: CatalogProduct[], sku: string, revision: number) {
  const row = db.prepare("SELECT previous FROM changes WHERE id=? AND sku=?").get(revision,sku);
  const previous = row && JSON.parse(String(row.previous)) as Partial<Fields>;
  if (!previous?.name) throw Error("Revisa el historial. El alta no se puede deshacer; puedes ocultar el equipo.");
  return update(db,products,"admin",sku,revision,previous,true);
}
