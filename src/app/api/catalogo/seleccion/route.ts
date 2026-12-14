import { summarizeDevice } from "../../../../lib/catalog/comparison";
import { draftCatalog, localPreviewEnabled, publishedCatalog } from "../../../../lib/catalog/read-catalog";
import { selectionRef, type SelectionRef } from "../../../../lib/catalog/selections";
import { productHref } from "../../../../lib/catalog/view-model";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const favorites = params.get("vista") === "favoritos";
  const refs = params.getAll("ref").slice(0, 16)
    .flatMap((item): SelectionRef[] => {
      if (item.length > 440) return [];
      try {
        const ref = selectionRef(JSON.parse(item));
        return ref && (favorites || ref.sku) ? [ref] : [];
      } catch {
        return [];
      }
    });
  const headers = { "Cache-Control": "private, no-store" };
  if (!refs.length) return Response.json([], { headers });
  const local = localPreviewEnabled();
  const relevant = refs.filter(({ path }) => path.startsWith("/demo/") === local);
  if (!relevant.length) return Response.json([], { headers });
  const products = await (local ? draftCatalog(true) : publishedCatalog());
  const byPath = new Map(products.map((product) => [productHref(product), product]));
  const devices = relevant.flatMap((ref) => {
    const product = byPath.get(ref.path);
    if (!product) return [];
    const selected = product.variants.find((item) => item.sku === ref.sku);
    const variant = selected ?? (favorites ? product.variants[0] : undefined);
    if (!favorites && !variant) return [];
    return [summarizeDevice(product, variant, { path: ref.path, sku: variant?.sku ?? null })];
  });
  return Response.json(devices, { headers });
}
