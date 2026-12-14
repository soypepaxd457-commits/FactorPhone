import { readFile } from "node:fs/promises";
import { assertLocalDatabase } from "./demo-guard.ts";
import { parseCatalogDrafts } from "./drafts.ts";
import { createDatabase } from "../db.ts";

export async function importCatalogDrafts(connectionString: string | undefined) {
  const url = assertLocalDatabase(connectionString, "demo");
  if (process.env.FACTOR_PHONE_SEED_DEMO !== "1") {
    throw new Error("Establece FACTOR_PHONE_SEED_DEMO=1 para importar el catálogo borrador.");
  }

  const source = new URL("../../../catalogo/50_modelos_borrador/catalogo_borrador.json", import.meta.url);
  const drafts = parseCatalogDrafts(JSON.parse(await readFile(source, "utf8")));
  const database = createDatabase(url);

  try {
    await database.$transaction(async (transaction) => {
      for (const draft of drafts) {
        const brand = await transaction.brand.upsert({
          where: { slug: draft.brandSlug },
          create: { name: draft.brand, slug: draft.brandSlug },
          update: {},
        });
        const content = {
          brandId: brand.id,
          name: draft.name,
          slug: draft.slug,
          biography: draft.biography,
          range: draft.range,
          sourceSegment: draft.sourceSegment,
        };
        const product = await transaction.product.upsert({
          where: { demoSourceId: draft.sourceId },
          create: { ...content, demoSourceId: draft.sourceId, isDemo: true },
          update: content,
        });
        const variant = await transaction.productVariant.upsert({
          where: { sku: draft.sku },
          create: { sku: draft.sku, productId: product.id, isDemo: true },
          update: { productId: product.id },
        });
        const specification = {
          processor: draft.processor,
          physicalRamGb: draft.physicalRamGb,
          storageGb: draft.storageGb,
          sourceUrl: draft.sourceUrl,
          verifiedAt: null,
        };
        await transaction.technicalSpecification.upsert({
          where: { variantId: variant.id },
          create: { ...specification, variantId: variant.id },
          update: specification,
        });
      }
    }, { timeout: 30_000 });
  } finally {
    await database.$disconnect();
  }

  return drafts.length;
}
