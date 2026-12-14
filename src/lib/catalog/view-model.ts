type AntutuBenchmark = { score: number; version: string; sourceUrl: string };

export type CatalogVariant = {
  sku: string;
  color: string | null;
  condition: "NEW" | "USED" | "REFURBISHED" | null;
  priceMinor: number | null;
  stockOnHand: number | null;
  promotion?: {
    offerPriceMinor: number;
    previousPriceMinor: number;
    evidence: string;
    startsAt: string;
    endsAt: string;
    verifiedAt: string;
  } | null;
  specification: {
    processor: string | null;
    physicalRamGb: number | null;
    storageGb: number | null;
    sourceUrl: string | null;
    verifiedAt: string | null;
    details: Record<string, string>;
    antutu?: AntutuBenchmark;
    benchmarkNote?: string;
  } | null;
};

export type CatalogProduct = {
  slug: string;
  name: string;
  biography: string;
  range: "ENTRY" | "MID" | "UPPER_MID" | "HIGH";
  brand: { name: string; slug: string };
  mode: "published" | "draft" | "sample";
  image: { src: string; alt: string } | null;
  variants: CatalogVariant[];
};

export const rangeLabel: Record<CatalogProduct["range"], string> = {
  ENTRY: "Gama de entrada", MID: "Gama media", UPPER_MID: "Gama media-alta", HIGH: "Gama alta",
};

export function antutuBenchmark(value: unknown): AntutuBenchmark | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return;
  const { score, version, sourceUrl } = value as Record<string, unknown>;
  if (typeof score !== "number" || !Number.isSafeInteger(score) || score <= 0) return;
  if (typeof version !== "string" || !/^v?\d{1,2}(?:\.\d{1,3}){0,2}$/i.test(version.trim())) return;
  const url = typeof sourceUrl === "string" ? URL.parse(sourceUrl) : null;
  if (url?.protocol !== "https:") return;
  return { score, version: `v${version.trim().replace(/^v/i, "")}`, sourceUrl: url.href };
}

const currency = new Intl.NumberFormat("es-DO", {
  style: "currency", currency: "DOP", minimumFractionDigits: 2,
});

export function formatDop(minor: number) {
  return currency.format(minor / 100);
}

export function productHref(product: CatalogProduct) {
  return `${product.mode === "published" ? "" : "/demo"}/celulares/${encodeURIComponent(product.brand.slug)}/${encodeURIComponent(product.slug)}`;
}

export function priceLabel(product: CatalogProduct, variant?: CatalogVariant) {
  if (variant?.priceMinor == null) return "Precio por confirmar";
  const amount = formatDop(variant.priceMinor);
  return product.mode === "sample" ? `Precio de prueba: ${amount}` : amount;
}

export function stockLabel(product: CatalogProduct, variant: CatalogVariant | undefined) {
  if (variant?.stockOnHand == null) return "Disponibilidad por confirmar";
  const status = variant.stockOnHand > 0 ? "Disponible" : "Agotado";
  return product.mode === "sample" ? `${status} en la prueba` : status;
}

export function conditionLabel(variant?: CatalogVariant) {
  switch (variant?.condition) {
    case "NEW": return "Nuevo";
    case "USED": return "Usado";
    case "REFURBISHED": return "Reacondicionado";
    default: return "Condición por confirmar";
  }
}

export function variantLabel(variant: CatalogVariant) {
  const ram = variant.specification?.physicalRamGb;
  const storage = variant.specification?.storageGb;
  return [variant.color, ram == null ? null : `${ram} GB RAM`, storage == null ? null : `${storage} GB`]
    .filter(Boolean).join(" · ") || variant.sku;
}
