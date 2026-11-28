import { Suspense } from "react";
import { CatalogSkeleton } from "@/src/components/layout/loading";
import { CatalogResults } from "@/src/components/search/catalog-results";
import { readParams, type SearchParams } from "@/src/lib/property-filters";
import { pageMetadata } from "@/src/lib/seo";

type Props = { searchParams: Promise<SearchParams> };

export async function generateMetadata({ searchParams }: Props) {
  const filtered = Object.keys(readParams(await searchParams)).length > 0;
  return {
    ...pageMetadata("Nieruchomości", "/nieruchomosci", "Wyszukaj mieszkania, domy, działki i lokale w sześciu polskich miastach."),
    robots: filtered ? { index: false, follow: true } : undefined,
  };
}

export default function ListingsPage({ searchParams }: Props) {
  return <Suspense fallback={<CatalogSkeleton />}><CatalogResults searchParams={searchParams} /></Suspense>;
}
