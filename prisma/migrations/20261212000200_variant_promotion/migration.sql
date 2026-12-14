CREATE TABLE "VariantPromotion" (
    "variantId" UUID NOT NULL,
    "isDemo" BOOLEAN NOT NULL DEFAULT false,
    "offerPriceMinor" INTEGER NOT NULL,
    "previousPriceMinor" INTEGER NOT NULL,
    "evidence" TEXT NOT NULL,
    "startsAt" TIMESTAMP(3) NOT NULL,
    "endsAt" TIMESTAMP(3) NOT NULL,
    "verifiedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "VariantPromotion_pkey" PRIMARY KEY ("variantId"),
    CONSTRAINT "VariantPromotion_evidence_check" CHECK (NOT "isDemo" AND length(btrim("evidence")) > 0),
    CONSTRAINT "VariantPromotion_price_check" CHECK ("offerPriceMinor" > 0 AND "previousPriceMinor" > "offerPriceMinor"),
    CONSTRAINT "VariantPromotion_period_check" CHECK ("endsAt" > "startsAt")
);

CREATE UNIQUE INDEX "VariantPromotion_variantId_isDemo_key" ON "VariantPromotion"("variantId", "isDemo");

ALTER TABLE "VariantPromotion"
    ADD CONSTRAINT "VariantPromotion_variantId_isDemo_fkey"
    FOREIGN KEY ("variantId", "isDemo") REFERENCES "ProductVariant"("id", "isDemo")
    ON DELETE RESTRICT ON UPDATE CASCADE;
