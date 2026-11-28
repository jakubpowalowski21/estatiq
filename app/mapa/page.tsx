import { Suspense } from "react";
import { CatalogSkeleton } from "@/src/components/layout/loading";
import { CatalogResults } from "@/src/components/search/catalog-results";
import type { SearchParams } from "@/src/lib/property-filters";
import { pageMetadata } from "@/src/lib/seo";

export const metadata = { ...pageMetadata("Mapa nieruchomości", "/mapa", "Zobacz, gdzie znajdują się przykładowe nieruchomości ESTATIQ."), robots: { index: false, follow: true } };

export default function MapPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  return <Suspense fallback={<CatalogSkeleton map />}><CatalogResults searchParams={searchParams} map /></Suspense>;
}
