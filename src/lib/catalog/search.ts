import { parseDopMinor } from "../money.ts";
import { rangeLabel, type CatalogProduct, type CatalogVariant } from "./view-model.ts";

export const ranges = {
  entrada: "ENTRY", media: "MID", "media-alta": "UPPER_MID", alta: "HIGH",
} as const;
export const conditions = { nuevo: "NEW", usado: "USED", reacondicionado: "REFURBISHED" } as const;
export const sortOptions = {
  relevancia: "Relevancia", nombre: "Nombre", "menor-precio": "Menor precio", "mayor-precio": "Mayor precio",
} as const;

type Query = Record<string, string | string[] | undefined>;
const pageSize = 12;
const collator = new Intl.Collator("es-DO", { numeric: true, sensitivity: "base" });

export function normalizeSearch(value: string) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

function stringValue(value: Query[string], maximum = 160) {
  return typeof value === "string" ? value.trim().slice(0, maximum) : "";
}

export function parseCatalogQuery(input: Query, offersOnly = false) {
  const query = stringValue(input.q);
  const brands = [...new Set([input.marca ?? []].flat().filter((brand) =>
    /^[a-z0-9][a-z0-9-]{0,79}$/.test(brand)))].sort().slice(0, 30);
  const rawRange = stringValue(input.gama);
  const range: keyof typeof ranges | "" = Object.hasOwn(ranges, rawRange) ? rawRange as keyof typeof ranges : "";
  const rawCondition = stringValue(input.condicion);
  const condition: keyof typeof conditions | "" = Object.hasOwn(conditions, rawCondition) ? rawCondition as keyof typeof conditions : "";
  const rawStock = stringValue(input.stock);
  const stock = rawStock === "disponible" || rawStock === "agotado" ? rawStock : "";
  const rawSort = stringValue(input.orden);
  const sort = Object.hasOwn(sortOptions, rawSort) ? rawSort as keyof typeof sortOptions : "relevancia";
  const rawPage = stringValue(input.pagina);
  const page = /^[1-9]\d{0,7}$/.test(rawPage) ? Number(rawPage) : 1;
  const min = stringValue(input.min);
  const max = stringValue(input.max);
  let minMinor: number | undefined;
  let maxMinor: number | undefined;
  let error = "";
  try {
    if (min) minMinor = parseDopMinor(min.replace(",", "."));
    if (max) maxMinor = parseDopMinor(max.replace(",", "."));
    if (minMinor !== undefined && maxMinor !== undefined && minMinor > maxMinor) {
      error = "El presupuesto mínimo debe ser menor o igual al máximo.";
    }
  } catch {
    error = "Introduce montos válidos en RD$ con hasta dos decimales.";
  }
  return { query, brands, range, condition, stock, sort, page, min, max, minMinor, maxMinor, error, offersOnly };
}

export type CatalogFilters = ReturnType<typeof parseCatalogQuery>;

export function catalogUrl(filters: CatalogFilters, page = 1) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries({
    q: filters.query, gama: filters.range, min: filters.min, max: filters.max,
    condicion: filters.condition, stock: filters.stock,
    orden: filters.sort === "relevancia" ? "" : filters.sort,
    pagina: page > 1 ? String(page) : "",
  })) if (value) params.set(key, value);
  for (const brand of filters.brands) params.append("marca", brand);
  const query = params.toString();
  return `${filters.offersOnly ? "/ofertas" : "/celulares"}${query ? `?${query}` : ""}`;
}

export function safeCatalogBack(value: unknown) {
  if (typeof value !== "string" || value.length > 4000) return "/celulares";
  const path = value.split("?", 1)[0];
  return path === "/celulares" || path === "/ofertas" ? value : "/celulares";
}

function includesWords(text: string, query: string) {
  return query.split(" ").every((word) => text.includes(word));
}

function relevance(product: { name: string; brand: {name: string} }, query: string) {
  if (!query) return 1;
  const name = normalizeSearch(product.name);
  const brand = normalizeSearch(product.brand.name);
  if (query === name || query === brand || query === `${brand} ${name}`) return 4;
  if (name.startsWith(query) || brand.startsWith(query) || `${brand} ${name}`.startsWith(query)) return 3;
  return includesWords(`${brand} ${name}`, query) ? 1 : 0;
}

export type SearchProduct = { name: string; brand: { name: string } };
export type SearchSuggestion = { label: string; value: string; kind: "Marca" | "Modelo" };

export function suggestionKey(key: string, active: number, items: SearchSuggestion[]) {
  if (key === "Escape") return { kind: "close" } as const;
  if (!items.length) return;
  if (key === "ArrowDown") return { kind: "move", index: (active + 1) % items.length } as const;
  if (key === "ArrowUp") return { kind: "move", index: active <= 0 ? items.length - 1 : active - 1 } as const;
  if (key === "Enter" && items[active]) return { kind: "submit", value: items[active].value } as const;
}

export function catalogSuggestions(products: SearchProduct[], input: string): SearchSuggestion[] {
  const query = normalizeSearch(input.slice(0, 160));
  if (!query) return [];
  const results = new Map<string, SearchSuggestion & { rank: number }>();
  for (const product of products) {
    const brand = normalizeSearch(product.brand.name);
    if (brand.includes(query)) {
      const label = product.brand.name;
      results.set(`brand:${brand}`, { label, value: label, kind: "Marca", rank: brand.startsWith(query) ? 0 : 2 });
    }
    const rank = relevance(product, query);
    if (rank) {
      const name = normalizeSearch(product.name);
      const label = name.startsWith(`${brand} `) ? product.name : `${product.brand.name} ${product.name}`;
      results.set(`model:${normalizeSearch(label)}`, { label, value: label, kind: "Modelo", rank: rank >= 3 ? 1 : 3 });
    }
  }
  return [...results.values()].sort((a,b) => a.rank - b.rank || collator.compare(a.label,b.label))
    .slice(0, 8).map(({ label, value, kind }) => ({ label, value, kind }));
}

function matchesVariant(variant: CatalogVariant, filters: CatalogFilters, now: number) {
  const cost = variant.priceMinor;
  if (filters.minMinor !== undefined && (cost == null || cost < filters.minMinor)) return false;
  if (filters.maxMinor !== undefined && (cost == null || cost > filters.maxMinor)) return false;
  if (filters.condition && variant.condition !== conditions[filters.condition]) return false;
  if (filters.stock === "disponible" && (variant.stockOnHand ?? 0) <= 0) return false;
  if (filters.stock === "agotado" && variant.stockOnHand !== 0) return false;
  return !filters.offersOnly || isActiveOffer(variant, now);
}

export function isActiveOffer(variant: CatalogVariant, now = Date.now()) {
  const promotion = variant.promotion;
  return !!promotion && variant.priceMinor !== null && (variant.stockOnHand ?? 0) > 0
    && variant.priceMinor === promotion.offerPriceMinor && variant.priceMinor > 0
    && promotion.previousPriceMinor > variant.priceMinor && promotion.evidence.trim().length > 0
    && Date.parse(promotion.verifiedAt) <= now && Date.parse(promotion.startsAt) <= now
    && now < Date.parse(promotion.endsAt);
}

export function comparePrices(left: number | null, right: number | null, sort: CatalogFilters["sort"]) {
  if (left === right) return 0;
  if (left === null) return 1;
  if (right === null) return -1;
  return sort === "mayor-precio" ? right - left : left - right;
}

export function searchCatalog(products: CatalogProduct[], filters: CatalogFilters, now = Date.now()) {
  const query = normalizeSearch(filters.query);
  const constrainedVariant = !!(filters.min || filters.max || filters.condition || filters.stock || filters.offersOnly);
  const results = filters.error ? [] : products.flatMap((product) => {
    if (filters.offersOnly && product.mode !== "published") return [];
    if (filters.range && product.range !== ranges[filters.range]) return [];
    if (filters.brands.length && !filters.brands.includes(product.brand.slug)) return [];
    const rank = relevance(product, query);
    if (!rank) return [];
    const candidates = product.variants.filter((variant) => matchesVariant(variant, filters, now));
    if (constrainedVariant && !candidates.length) return [];
    const variant = candidates.sort((a,b) => comparePrices(a.priceMinor,b.priceMinor,filters.sort))[0];
    return [{ product, variant, rank }];
  });
  const byName = (a: CatalogProduct, b: CatalogProduct) =>
    collator.compare(a.name, b.name) || collator.compare(a.brand.slug, b.brand.slug) || collator.compare(a.slug, b.slug);
  const grouped = !query && !filters.brands.length && !filters.range && !constrainedVariant && filters.sort === "relevancia";
  const rangeOrder = Object.keys(rangeLabel);
  results.sort((a,b) => {
    if (filters.sort === "menor-precio" || filters.sort === "mayor-precio") {
      return comparePrices(a.variant?.priceMinor ?? null,b.variant?.priceMinor ?? null,filters.sort) || byName(a.product,b.product);
    }
    if (filters.sort === "nombre") return byName(a.product,b.product);
    const rangeOrderDifference = grouped ? rangeOrder.indexOf(a.product.range) - rangeOrder.indexOf(b.product.range) : 0;
    return b.rank - a.rank || rangeOrderDifference || byName(a.product,b.product);
  });
  const total = results.length;
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(filters.page, pages);
  return { results: results.slice((page - 1) * pageSize, page * pageSize), total, page, pages, grouped };
}
