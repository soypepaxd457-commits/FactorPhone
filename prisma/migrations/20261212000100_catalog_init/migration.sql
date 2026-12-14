CREATE TYPE "ProductRange" AS ENUM ('ENTRY', 'MID', 'UPPER_MID', 'HIGH');
CREATE TYPE "ProductCondition" AS ENUM ('NEW', 'USED', 'REFURBISHED');

CREATE TABLE "Brand" (
    "id" UUID NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    CONSTRAINT "Brand_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Product" (
    "id" UUID NOT NULL,
    "brandId" UUID NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "biography" TEXT NOT NULL,
    "range" "ProductRange" NOT NULL,
    "sourceSegment" TEXT,
    "demoSourceId" TEXT,
    "isDemo" BOOLEAN NOT NULL DEFAULT false,
    "published" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Product_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Product_demo_isolation_check" CHECK (
        ("isDemo" AND NOT "published" AND "demoSourceId" IS NOT NULL AND "sourceSegment" IS NOT NULL)
        OR (NOT "isDemo" AND "demoSourceId" IS NULL)
    )
);

CREATE TABLE "ProductVariant" (
    "id" UUID NOT NULL,
    "productId" UUID NOT NULL,
    "isDemo" BOOLEAN NOT NULL DEFAULT false,
    "sku" TEXT NOT NULL,
    "color" TEXT,
    "condition" "ProductCondition",
    "priceMinor" INTEGER,
    "stockOnHand" INTEGER,
    "active" BOOLEAN NOT NULL DEFAULT false,
    CONSTRAINT "ProductVariant_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "ProductVariant_sku_format_check" CHECK ("sku" ~ '^[A-Z0-9][A-Z0-9_-]{0,63}$'),
    CONSTRAINT "ProductVariant_amounts_check" CHECK ("priceMinor" >= 0 AND "stockOnHand" >= 0),
    CONSTRAINT "ProductVariant_demo_isolation_check" CHECK (
        ("isDemo" AND "sku" LIKE 'DEMO-%' AND NOT "active" AND "condition" IS NULL
            AND "priceMinor" IS NULL AND "stockOnHand" IS NULL)
        OR (NOT "isDemo" AND "sku" NOT LIKE 'DEMO-%')
    ),
    CONSTRAINT "ProductVariant_activation_check" CHECK (
        NOT "active" OR ("priceMinor" IS NOT NULL AND "stockOnHand" IS NOT NULL AND "condition" IS NOT NULL)
    )
);

CREATE TABLE "TechnicalSpecification" (
    "variantId" UUID NOT NULL,
    "processor" TEXT,
    "physicalRamGb" INTEGER,
    "storageGb" INTEGER,
    "sourceUrl" TEXT,
    "verifiedAt" TIMESTAMP(3),
    "details" JSONB,
    CONSTRAINT "TechnicalSpecification_pkey" PRIMARY KEY ("variantId"),
    CONSTRAINT "TechnicalSpecification_capacity_check" CHECK ("physicalRamGb" > 0 AND "storageGb" > 0)
);

CREATE TABLE "ProductImage" (
    "id" UUID NOT NULL,
    "productId" UUID NOT NULL,
    "objectKey" TEXT NOT NULL,
    "alt" TEXT NOT NULL,
    "position" INTEGER NOT NULL,
    CONSTRAINT "ProductImage_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "ProductImage_position_check" CHECK ("position" >= 0)
);

CREATE TABLE "InventoryMovement" (
    "id" UUID NOT NULL,
    "variantId" UUID NOT NULL,
    "isDemo" BOOLEAN NOT NULL DEFAULT false,
    "delta" INTEGER NOT NULL,
    "stockAfter" INTEGER NOT NULL,
    "reason" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "InventoryMovement_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "InventoryMovement_values_check" CHECK (NOT "isDemo" AND "delta" <> 0 AND "stockAfter" >= 0)
);

CREATE UNIQUE INDEX "Brand_slug_key" ON "Brand"("slug");
CREATE UNIQUE INDEX "Product_demoSourceId_key" ON "Product"("demoSourceId");
CREATE UNIQUE INDEX "Product_id_isDemo_key" ON "Product"("id", "isDemo");
CREATE UNIQUE INDEX "Product_brandId_slug_key" ON "Product"("brandId", "slug");
CREATE INDEX "Product_published_isDemo_range_idx" ON "Product"("published", "isDemo", "range");
CREATE UNIQUE INDEX "ProductVariant_sku_key" ON "ProductVariant"("sku");
CREATE UNIQUE INDEX "ProductVariant_id_isDemo_key" ON "ProductVariant"("id", "isDemo");
CREATE INDEX "ProductVariant_productId_isDemo_active_priceMinor_idx" ON "ProductVariant"("productId", "isDemo", "active", "priceMinor");
CREATE UNIQUE INDEX "ProductImage_productId_position_key" ON "ProductImage"("productId", "position");
CREATE INDEX "InventoryMovement_variantId_createdAt_idx" ON "InventoryMovement"("variantId", "createdAt");

ALTER TABLE "Product" ADD CONSTRAINT "Product_brandId_fkey" FOREIGN KEY ("brandId") REFERENCES "Brand"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "ProductVariant" ADD CONSTRAINT "ProductVariant_productId_isDemo_fkey" FOREIGN KEY ("productId", "isDemo") REFERENCES "Product"("id", "isDemo") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "TechnicalSpecification" ADD CONSTRAINT "TechnicalSpecification_variantId_fkey" FOREIGN KEY ("variantId") REFERENCES "ProductVariant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "ProductImage" ADD CONSTRAINT "ProductImage_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "InventoryMovement" ADD CONSTRAINT "InventoryMovement_variantId_isDemo_fkey" FOREIGN KEY ("variantId", "isDemo") REFERENCES "ProductVariant"("id", "isDemo") ON DELETE RESTRICT ON UPDATE CASCADE;
