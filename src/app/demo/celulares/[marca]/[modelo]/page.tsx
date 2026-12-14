import { notFound } from "next/navigation";
import { ProductDetail } from "../../../../components/catalog-product";
import { draftCatalog } from "../../../../../lib/catalog/read-catalog";

export const dynamic = "force-dynamic";

export default async function DraftProductPage({ params, searchParams }: {
  params: Promise<{ marca: string; modelo: string }>;
  searchParams: Promise<{ variante?: string | string[]; volver?: string | string[] }>;
}) {
  const [{ marca, modelo }, { variante, volver }] = await Promise.all([params, searchParams]);
  const products = await draftCatalog(true);
  const product = products.find((item) => item.brand.slug === marca && item.slug === modelo);
  if (!product) notFound();
  return <ProductDetail product={product} sku={typeof variante === "string" ? variante : undefined} back={typeof volver === "string" ? volver : undefined} />;
}
