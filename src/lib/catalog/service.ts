import type { PrismaClient } from "../../generated/prisma/client.ts";

export function listPublishedSearchProducts(database: PrismaClient) {
  return database.product.findMany({
    where: { published: true, isDemo: false },
    select: { name: true, brand: { select: { name: true } } },
  });
}

export function listPublishedProducts(database: PrismaClient, filters?: { brand: string; slug: string }) {
  return database.product.findMany({
    where: {
      published: true,
      isDemo: false,
      ...(filters ? { brand: { slug: filters.brand }, slug: filters.slug } : {}),
    },
    orderBy: [{ name: "asc" }, { id: "asc" }],
    select: {
      name: true,
      slug: true,
      biography: true,
      range: true,
      brand: { select: { name: true, slug: true } },
      images: { orderBy: { position: "asc" }, take: 1, select: { objectKey: true, alt: true } },
      variants: {
        where: { active: true, isDemo: false },
        orderBy: [{ priceMinor: "asc" }, { sku: "asc" }],
        select: {
          sku: true,
          color: true,
          condition: true,
          priceMinor: true,
          stockOnHand: true,
          promotion: {
            select: { offerPriceMinor: true, previousPriceMinor: true, evidence: true, startsAt: true, endsAt: true, verifiedAt: true },
          },
          specification: {
            select: { processor: true, physicalRamGb: true, storageGb: true, sourceUrl: true, verifiedAt: true, details: true },
          },
        },
      },
    },
  });
}
