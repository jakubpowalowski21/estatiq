import type { MetadataRoute } from "next";
import { agents } from "@/src/data/agents";
import { articles } from "@/src/data/articles";
import { propertyHref } from "@/src/lib/format";
import { getCatalog } from "@/src/lib/properties";
import { siteUrl } from "@/src/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const absolute = (path: string) => new URL(path, siteUrl).href;
  const catalog = await getCatalog();
  return [
    ...["/", "/nieruchomosci", "/agenci", "/poradnik", "/o-nas", "/kontakt", "/polityka-prywatnosci"].map((path) => ({ url: absolute(path) })),
    ...catalog.map((property) => ({ url: absolute(propertyHref(property.slug)), lastModified: property.createdAt })),
    ...agents.map((agent) => ({ url: absolute("/agenci/" + agent.slug) })),
    ...articles.map((article) => ({ url: absolute("/poradnik/" + article.slug), lastModified: article.date })),
  ];
}
