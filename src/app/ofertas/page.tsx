import { CatalogResults } from "../components/catalog-results";

export const dynamic = "force-dynamic";

export default function OffersPage({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return <CatalogResults searchParams={searchParams} offersOnly />;
}
