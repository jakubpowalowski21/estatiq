export type PropertyType = "apartment" | "house" | "plot" | "commercial";
export type Transaction = "sale" | "rent";

export const propertyTypes = {
  apartment: { label: "Mieszkanie", plural: "Mieszkania", value: "mieszkanie", image: "/images/properties/apartment-02.jpg" },
  house: { label: "Dom", plural: "Domy", value: "dom", image: "/images/properties/house-03.jpg" },
  plot: { label: "Działka", plural: "Działki", value: "dzialka", image: "/images/properties/plot-03.jpg" },
  commercial: { label: "Lokal", plural: "Lokale", value: "lokal", image: "/images/properties/commercial-05.jpg" },
} satisfies Record<PropertyType, { label: string; plural: string; value: string; image: string }>;

export const markets = { primary: "Pierwotny", secondary: "Wtórny" };
export const conditions = { renovation: "Do remontu", good: "Dobry", excellent: "Bardzo dobry", developer: "Deweloperski" };
export const amenities = ["Balkon", "Taras", "Ogród", "Garaż / parking", "Winda", "Klimatyzacja"] as const;
export type Amenity = (typeof amenities)[number];

export const cities = [
  { name: "Warszawa", value: "warszawa" },
  { name: "Kraków", value: "krakow" },
  { name: "Wrocław", value: "wroclaw" },
  { name: "Poznań", value: "poznan" },
  { name: "Gdańsk", value: "gdansk" },
  { name: "Gorzów Wielkopolski", value: "gorzow-wielkopolski" },
];

export type PropertySummary = {
  id: number;
  slug: string;
  title: string;
  transaction: Transaction;
  type: PropertyType;
  price: number;
  area: number;
  rooms: number | null;
  floor: number | null;
  yearBuilt: number | null;
  market: keyof typeof markets | null;
  condition: keyof typeof conditions | null;
  city: string;
  district: string | null;
  latitude: number | null;
  longitude: number | null;
  cover: string;
  amenities: Amenity[];
  agentId: number;
  createdAt: string;
  featured: boolean;
};

export type Property = PropertySummary & {
  totalFloors: number | null;
  heating: string | null;
  images: string[];
  description: string[];
};
