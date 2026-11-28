import { normalize } from "@/src/lib/format";
import { amenities, propertyTypes, type PropertySummary, type PropertyType } from "@/src/types/property";

export type SearchParams = Record<string, string | string[] | undefined>;
export const sortOptions = [
  ["najnowsze", "Najnowsze"],
  ["cena-asc", "Cena rosnąco"],
  ["cena-desc", "Cena malejąco"],
  ["powierzchnia-asc", "Powierzchnia rosnąco"],
  ["powierzchnia-desc", "Powierzchnia malejąco"],
  ["cena-m2", "Cena za m² rosnąco"],
] as const;
export const amenityFilters = ["balkon", "taras", "ogrod", "parking", "winda"] as const;
export const rangeFilters = [
  { key: "cena", label: "Cena (zł)", field: "price" },
  { key: "powierzchnia", label: "Powierzchnia (m²)", field: "area" },
  { key: "pietro", label: "Piętro", field: "floor" },
  { key: "rok", label: "Rok budowy", field: "yearBuilt" },
] as const;
export const filterKeys = ["transakcja", "miasto", "typ", "pokoje", "rynek", "stan",
  ...amenityFilters, ...rangeFilters.flatMap(({ key }) => [key + "Min", key + "Max"])] as const;

export function getType(value: string) {
  return (Object.keys(propertyTypes) as PropertyType[]).find((key) => propertyTypes[key].value === value);
}

export function readParams(input: SearchParams) {
  const result: Record<string, string> = {};
  for (const key of [...filterKeys, "page", "sort"]) {
    const value = input[key];
    const first = Array.isArray(value) ? value[0] : value;
    if (first?.trim()) result[key] = first.trim().slice(0, 100);
  }
  return result;
}

export function withQuery(path: string, values: Record<string, string | number | undefined>) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(values)) {
    if (value !== undefined && String(value).trim()) query.set(key, String(value).trim());
  }
  return query.size ? path + "?" + query.toString() : path;
}

function readBound(value: string | undefined) {
  return value && /^-?\d+(?:\.\d+)?$/.test(value) && Number.isFinite(Number(value)) ? Number(value) : undefined;
}

export function filterProperties(catalog: PropertySummary[], values: Record<string, string>) {
  const transaction = { kupno: "sale", wynajem: "rent" }[values.transakcja];
  const type = getType(values.typ);
  const city = normalize(values.miasto ?? "");
  const rooms = ["1", "2", "3", "4", "5"].includes(values.pokoje) ? Number(values.pokoje) : undefined;
  const market = { pierwotny: "primary", wtorny: "secondary" }[values.rynek];
  const condition = { remont: "renovation", dobry: "good", "bardzo-dobry": "excellent", deweloperski: "developer" }[values.stan];
  const ranges = rangeFilters.filter(({ field }) => !(type === "plot" && ["floor", "yearBuilt"].includes(field)))
    .filter(({ field }) => !(type === "house" && field === "floor"))
    .map(({ key, field }) => ({ field, min: readBound(values[key + "Min"]), max: readBound(values[key + "Max"]) }));
  const required = amenities.filter((_, index) => amenityFilters[index] && values[amenityFilters[index]] === "1");
  const matches = catalog.filter((property) => {
    if (transaction && property.transaction !== transaction) return false;
    if (type && property.type !== type) return false;
    if (city && !normalize([property.city, property.district].filter(Boolean).join(" ")).includes(city)) return false;
    if (type !== "plot" && rooms && (rooms === 5 ? (property.rooms ?? 0) < 5 : property.rooms !== rooms)) return false;
    if (type !== "plot" && market && property.market !== market) return false;
    if (type !== "plot" && condition && property.condition !== condition) return false;
    if (type !== "plot" && !required.every((item) => property.amenities.includes(item))) return false;
    return ranges.every(({ field, min, max }) => {
      if (min === undefined && max === undefined) return true;
      const value = property[field];
      return value !== null && (min === undefined || value >= min) && (max === undefined || value <= max);
    });
  });
  const sorters: Record<string, (a: PropertySummary, b: PropertySummary) => number> = {
    "cena-asc": (a, b) => a.price - b.price,
    "cena-desc": (a, b) => b.price - a.price,
    "powierzchnia-asc": (a, b) => a.area - b.area,
    "powierzchnia-desc": (a, b) => b.area - a.area,
    "cena-m2": (a, b) => a.price / a.area - b.price / b.area,
  };
  if (Object.hasOwn(sorters, values.sort)) matches.sort(sorters[values.sort]);
  return matches;
}
