import type { Metadata } from "next";

const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || (productionDomain ? "https://" + productionDomain : "http://localhost:3000"),
);
export const siteDescription = "Przeglądaj mieszkania, domy, działki i lokale. Zapisuj ulubione nieruchomości i porównuj oferty w ESTATIQ.";

export function pageMetadata(title: string, path: string, description?: string, image?: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: title + " | ESTATIQ", description, url: path, images: image ? [image] : undefined },
  };
}

export function structuredData(value: object) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
