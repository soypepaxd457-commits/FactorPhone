import "dotenv/config";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import test from "node:test";
import { assertLocalDatabase } from "../../src/lib/catalog/demo-guard.ts";
import { importCatalogDrafts } from "../../src/lib/catalog/import-drafts.ts";
import { listPublishedProducts } from "../../src/lib/catalog/service.ts";
import { adjustStock } from "../../src/lib/catalog/stock.ts";
import { createDatabase } from "../../src/lib/db.ts";

test("la semilla es repetible y la BD impide publicar un borrador", async () => {
  const url = assertLocalDatabase(process.env.DATABASE_URL, "demo");
  const database = createDatabase(url);
  try {
    assert.equal(await importCatalogDrafts(url), 50);
    const firstIds = await database.product.findMany({
      where: { isDemo: true },
      orderBy: { demoSourceId: "asc" },
      select: { id: true },
    });
    assert.equal(firstIds.length, 50);
    assert.equal(await importCatalogDrafts(url), 50);
    assert.deepEqual(await database.product.findMany({
      where: { isDemo: true },
      orderBy: { demoSourceId: "asc" },
      select: { id: true },
    }), firstIds);
    assert.equal(await database.product.count({ where: { isDemo: true, published: true } }), 0);
    assert.equal(await database.productVariant.count({
      where: {
        isDemo: true,
        OR: [{ active: true }, { priceMinor: { not: null } }, { stockOnHand: { not: null } }],
      },
    }), 0);
    await assert.rejects(
      database.$executeRaw`UPDATE "Product" SET "published" = true WHERE "id" = ${firstIds[0].id}::uuid`,
      /23514|Product_demo_isolation_check/,
    );
    const published = await listPublishedProducts(database);
    assert.ok(published.every((product) => !product.slug.startsWith("demo-")));
  } finally {
    await database.$disconnect();
  }
});

test("PostgreSQL aplica SKU, precio y stock y registra el ajuste concurrente", async () => {
  const database = createDatabase(assertLocalDatabase(process.env.TEST_DATABASE_URL, "test"));
  const brandId = randomUUID();
  const productId = randomUUID();
  const variantId = randomUUID();
  const sku = `TEST-${variantId.toUpperCase()}`;

  try {
    await database.brand.create({ data: { id: brandId, slug: `test-${brandId}`, name: "Prueba local" } });
    await database.product.create({
      data: { id: productId, brandId, name: "Teléfono de prueba", slug: productId, biography: "Prueba", range: "ENTRY" },
    });
    await database.productVariant.create({ data: { id: variantId, productId, sku, priceMinor: 25005 } });

    await assert.rejects(
      database.productVariant.create({ data: { productId, sku } }),
      { code: "P2002" },
    );
    await assert.rejects(
      database.$executeRaw`UPDATE "ProductVariant" SET "priceMinor" = -1 WHERE "id" = ${variantId}::uuid`,
      /23514|ProductVariant_amounts_check/,
    );

    await adjustStock(database, { variantId, delta: 1, reason: "Alta de prueba" });
    const outcomes = await Promise.allSettled([
      adjustStock(database, { variantId, delta: -1, reason: "Salida de prueba A" }),
      adjustStock(database, { variantId, delta: -1, reason: "Salida de prueba B" }),
    ]);
    assert.equal(outcomes.filter((item) => item.status === "fulfilled").length, 1);
    assert.equal(outcomes.filter((item) => item.status === "rejected" && item.reason instanceof RangeError).length, 1);
    assert.equal(await database.inventoryMovement.count({ where: { variantId } }), 2);
    const saved = await database.productVariant.findUniqueOrThrow({ where: { id: variantId } });
    assert.equal(saved.stockOnHand, 0);
    assert.equal(saved.priceMinor, 25005);

    const lookup = { brand: `test-${brandId}`, slug: productId };
    assert.deepEqual(await listPublishedProducts(database, lookup), []);
    await database.product.update({ where: { id: productId }, data: { published: true } });
    const [withoutActiveVariants] = await listPublishedProducts(database, lookup);
    assert.deepEqual(withoutActiveVariants.variants, []);
    await database.productVariant.update({ where: { id: variantId }, data: { active: true, condition: "NEW" } });
    const [published] = await listPublishedProducts(database, lookup);
    assert.equal(published.variants[0].sku, sku);
    assert.equal(published.variants[0].priceMinor, 25005);
    assert.equal(published.variants[0].stockOnHand, 0);
    const promo = {
      variantId, offerPriceMinor: 25005, previousPriceMinor: 30500, evidence: "Prueba local",
      startsAt: new Date("2026-12-01T00:00:00Z"), endsAt: new Date("2026-12-31T00:00:00Z"),
      verifiedAt: new Date("2026-11-30T00:00:00Z"),
    };
    await database.variantPromotion.create({ data: promo });
    const [withPromo] = await listPublishedProducts(database, lookup);
    assert.equal(withPromo.variants[0].promotion?.previousPriceMinor, 30500);
    await assert.rejects(
      database.$executeRaw`UPDATE "VariantPromotion" SET "evidence" = ' ' WHERE "variantId" = ${variantId}::uuid`,
      /23514|VariantPromotion_evidence_check/,
    );
    await assert.rejects(
      database.$executeRaw`UPDATE "VariantPromotion" SET "endsAt" = "startsAt" WHERE "variantId" = ${variantId}::uuid`,
      /23514|VariantPromotion_period_check/,
    );
  } finally {
    try {
      await database.$transaction([
        database.variantPromotion.deleteMany({ where: { variantId } }),
        database.inventoryMovement.deleteMany({ where: { variantId } }),
        database.productVariant.deleteMany({ where: { id: variantId } }),
        database.product.deleteMany({ where: { id: productId } }),
        database.brand.deleteMany({ where: { id: brandId } }),
      ]);
    } finally {
      await database.$disconnect();
    }
  }
});
