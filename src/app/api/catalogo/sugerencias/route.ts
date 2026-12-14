import { draftCatalog, localPreviewEnabled, publishedSearchProducts } from "../../../../lib/catalog/read-catalog";
import { catalogSuggestions, normalizeSearch } from "../../../../lib/catalog/search";

export async function GET(request: Request) {
  const input = new URL(request.url).searchParams.get("q")?.slice(0, 160) ?? "";
  const headers = { "Cache-Control": "private, no-store" };
  if (!normalizeSearch(input)) return Response.json([], { headers });
  const products = localPreviewEnabled() ? await draftCatalog() : await publishedSearchProducts();
  return Response.json(catalogSuggestions(products,input), { headers });
}
