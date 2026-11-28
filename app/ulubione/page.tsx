import { PageHeading } from "@/src/components/layout/page-heading";
import { SavedProperties } from "@/src/components/property/saved-properties";
import { getCatalog } from "@/src/lib/properties";
import { pageMetadata } from "@/src/lib/seo";

export const metadata = { ...pageMetadata("Ulubione", "/ulubione"), robots: { index: false, follow: true } };

export default async function FavoritesPage() {
  const catalog = await getCatalog();
  return <div className="container inner-page"><PageHeading title="Ulubione"><p>Oferty zapisane w tej przeglądarce.</p></PageHeading><SavedProperties catalog={catalog} /></div>;
}
