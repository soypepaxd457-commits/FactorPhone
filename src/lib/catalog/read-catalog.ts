import { applyCatalog } from "../admin/catalog";
import { stat } from "node:fs/promises";
import { join } from "node:path";
import { createDatabase } from "../db";
import { parseCatalogDrafts } from "./drafts";
import { listPublishedProducts, listPublishedSearchProducts } from "./service";
import { antutuBenchmark, type CatalogProduct, type CatalogVariant } from "./view-model";

export function localPreviewEnabled(rawUrl = process.env.DATABASE_URL) {
  const url = rawUrl ? URL.parse(rawUrl) : null;
  return !!url && ["postgres:", "postgresql:"].includes(url.protocol)
    && ["127.0.0.1", "localhost", "[::1]"].includes(url.hostname)
    && url.pathname === "/factor_phone_demo" && !url.search && !url.hash;
}

export async function publishedSearchProducts() {
  if (!process.env.DATABASE_URL || localPreviewEnabled()) return [];
  const database = createDatabase();
  try {
    return await listPublishedSearchProducts(database);
  } finally {
    await database.$disconnect();
  }
}

function link(value: string | null) {
  const url = value ? URL.parse(value) : null;
  return url?.protocol === "https:" ? url.href : null;
}

function benchmarkFromDetails(details: unknown) {
  return details && typeof details === "object" && "antutu" in details
    ? antutuBenchmark(details.antutu)
    : undefined;
}

async function trustedImage(image: { objectKey: string; alt: string } | undefined) {
  if (!image) return null;
  const segments = image.objectKey.split("/");
  if (!segments.every((segment) => /^[a-zA-Z0-9_-][a-zA-Z0-9_.-]*$/.test(segment))) return null;
  if (!/\.(?:avif|webp|png|jpe?g)$/i.test(segments.at(-1) ?? "")) return null;
  const file = await stat(join(process.cwd(), "public", "productos", ...segments)).catch(() => null);
  if (!file?.isFile()) return null;
  return { src: `/productos/${segments.map(encodeURIComponent).join("/")}`, alt: image.alt };
}

export async function publishedCatalog(filters?: { brand: string; slug: string }): Promise<CatalogProduct[]> {
  if (!process.env.DATABASE_URL || localPreviewEnabled()) return [];
  const database = createDatabase();
  try {
    const rows = await listPublishedProducts(database, filters);
    return await Promise.all(rows.map(async (row) => ({
      slug: row.slug,
      name: row.name,
      biography: row.biography,
      range: row.range,
      brand: row.brand,
      mode: "published",
      image: await trustedImage(row.images[0]),
      variants: row.variants.map((variant) => ({
        ...variant,
        promotion: variant.promotion ? {
          ...variant.promotion,
          startsAt: variant.promotion.startsAt.toISOString(),
          endsAt: variant.promotion.endsAt.toISOString(),
          verifiedAt: variant.promotion.verifiedAt.toISOString(),
        } : null,
        specification: variant.specification ? {
          ...variant.specification,
          sourceUrl: link(variant.specification.sourceUrl),
          verifiedAt: variant.specification.verifiedAt?.toISOString() ?? null,
          antutu: benchmarkFromDetails(variant.specification.details),
          details: Object.fromEntries(
            Object.entries(variant.specification.details ?? {}).filter((entry): entry is [string, string] => typeof entry[1] === "string"),
          ),
        } : null,
      })),
    })));
  } finally {
    await database.$disconnect();
  }
}

const sampleSpecs = {
  processor: null, physicalRamGb: 6, storageGb: 128, sourceUrl: null, verifiedAt: null, details: {},
};

const sampleVariant: CatalogVariant = {
  sku: "PRUEBA-128", color: "Gris", condition: "NEW", priceMinor: 1250000, stockOnHand: 2,
  specification: sampleSpecs,
};

const sample: CatalogProduct = {
  name: "Equipo de prueba", slug: "equipo-de-prueba",
  biography: "Modelo ficticio para probar las opciones de memoria, precio y disponibilidad.",
  brand: { name: "Factor Phone", slug: "factor-phone" }, range: "MID", mode: "sample", image: null,
  variants: [sampleVariant, {
    ...sampleVariant, sku: "PRUEBA-256", color: "Verde", priceMinor: 1480000, stockOnHand: 0,
    specification: { ...sampleSpecs, physicalRamGb: 8, storageGb: 256 },
  }],
};

export async function originalDrafts(): Promise<CatalogProduct[]> {
  if (!localPreviewEnabled()) return [];
  const { default: rows } = await import("../../../catalogo/catalogo_visual.json");
  const references = new Map(rows.map((row) => [row.id, row]));
  const products = parseCatalogDrafts(rows).map((draft): CatalogProduct => ({
    slug: draft.slug, name: draft.name, biography: draft.biography, range: draft.range,
    brand: { name: draft.brand, slug: draft.brandSlug }, mode: "draft",
    image: { src: `/productos/catalogo-factor-phone/${draft.sourceId}.jpg`, alt: `${draft.brand} ${draft.name}` },
    variants: [{
      sku: draft.sku, color: null, condition: null, priceMinor: null, stockOnHand: null,
      specification: {
        processor: draft.processor, physicalRamGb: draft.physicalRamGb, storageGb: draft.storageGb,
        sourceUrl: draft.sourceUrl, verifiedAt: null, details: {},
        antutu: antutuBenchmark(references.get(draft.sourceId)?.antutu),
        benchmarkNote: references.get(draft.sourceId)?.nota_antutu ?? undefined,
      },
    }],
  }));
  return products;
}

export async function draftCatalog(includeSample = false): Promise<CatalogProduct[]> {
  if (!localPreviewEnabled()) return [];
  const products = applyCatalog(await originalDrafts());
  return includeSample ? [sample, ...products] : products;
}
