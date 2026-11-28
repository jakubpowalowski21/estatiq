import type { PropertySummary } from "@/src/types/property";

const numberFormat = new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 2 });
const priceFormat = new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 0 });

export const formatNumber = (value: number) => numberFormat.format(value);
export const formatPrice = (value: number) => priceFormat.format(value) + " zł";
export const formatArea = (value: number) => formatNumber(value) + " m²";
export const locationLabel = (property: Pick<PropertySummary, "city" | "district">) =>
  [property.city, property.district].filter(Boolean).join(", ");
export const propertyHref = (slug: string) => "/nieruchomosci/" + slug;
export const listingCode = (id: number) => "EST-" + String(id).padStart(3, "0");

export function normalize(value: string) {
  return value.toLocaleLowerCase("pl-PL").normalize("NFD").replace(/\p{Diacritic}/gu, "")
    .replaceAll("ł", "l").replace(/[^a-z0-9]+/g, " ").trim();
}

export const publicationDate = (date: string) =>
  new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date));
