import "server-only";
import { neon } from "@neondatabase/serverless";
import { cache } from "react";
import type { Property, PropertySummary } from "@/src/types/property";

function database() {
  const url = process.env.DATABASE_URL_POOLED ?? process.env.DATABASE_URL;
  if (!url) throw new Error("Brakuje zmiennej DATABASE_URL_POOLED lub DATABASE_URL.");
  return neon(url);
}

const summaryColumns = `
  id, slug, title, transaction, type, price, area, rooms, floor, year_built AS "yearBuilt",
  market, condition, city, district, latitude, longitude, images[1] AS cover,
  amenities, agent_id AS "agentId", created_at::text AS "createdAt", featured
`;

export const getCatalog = cache(async function getCatalog(): Promise<PropertySummary[]> {
  const sql = database();
  return await sql.query(`SELECT ${summaryColumns} FROM estatiq_properties ORDER BY created_at DESC, id DESC`) as PropertySummary[];
});

export const getProperty = cache(async function getProperty(slug: string): Promise<Property | undefined> {
  const sql = database();
  const [property] = await sql.query(`
    SELECT ${summaryColumns}, total_floors AS "totalFloors", heating, images, description
    FROM estatiq_properties WHERE slug = $1
  `, [slug]) as Property[];
  return property;
});

export function similarProperties(property: PropertySummary, catalog: PropertySummary[]) {
  const score = (candidate: PropertySummary) =>
    Number(candidate.type === property.type) * 4 + Number(candidate.city === property.city) * 2;
  return catalog.filter((candidate) => candidate.id !== property.id && candidate.transaction === property.transaction)
    .sort((a, b) => score(b) - score(a) || Math.abs(a.price - property.price) - Math.abs(b.price - property.price))
    .slice(0, 3);
}
