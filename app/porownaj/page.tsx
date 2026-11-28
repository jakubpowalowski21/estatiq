import { PageHeading } from "@/src/components/layout/page-heading";
import { SavedProperties } from "@/src/components/property/saved-properties";
import { getCatalog } from "@/src/lib/properties";
import { pageMetadata } from "@/src/lib/seo";

export const metadata = { ...pageMetadata("Porównaj oferty", "/porownaj"), robots: { index: false, follow: true } };

export default async function ComparisonPage() {
  const catalog = await getCatalog();
  return <div className="container inner-page"><PageHeading title="Porównaj oferty"><p>Zestaw parametry maksymalnie trzech nieruchomości.</p></PageHeading><SavedProperties catalog={catalog} compare /></div>;
}
