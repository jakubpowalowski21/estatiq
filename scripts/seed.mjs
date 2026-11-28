import { readFile } from "node:fs/promises";
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL ?? process.env.DATABASE_URL_POOLED;
if (!url) throw new Error("Dodaj adres połączenia Neon do pliku .env.local.");
const sql = neon(url);

const locations = [
  ["Warszawa", 52.23, 21.01, ["Mokotów", "Żoliborz", "Wola", "Wilanów", "Bielany"]],
  ["Kraków", 50.06, 19.94, ["Podgórze", "Krowodrza", "Grzegórzki", "Dębniki"]],
  ["Wrocław", 51.11, 17.04, ["Krzyki", "Nadodrze", "Psie Pole", "Biskupin"]],
  ["Poznań", 52.41, 16.93, ["Jeżyce", "Grunwald", "Wilda", "Sołacz"]],
  ["Gdańsk", 54.36, 18.64, ["Oliwa", "Wrzeszcz", "Przymorze", "Osowa"]],
  ["Gorzów Wielkopolski", 52.73, 15.23, ["Górczyn", "Piaski", "Zawarcie", "Santok"]],
];

// title, city index, district index, sale price or monthly rent, area, cover number, rooms, floor
const inventory = {
  apartment: [
    ["Apartament z widokiem na miasto",0,0,1249000,78,1,3,2],
    ["Mieszkanie z wysokimi oknami",1,0,849000,63,12,3,3],
    ["Loft przy parku",3,0,765000,61,20,2,4],
    ["Jasne mieszkanie blisko tramwaju",2,1,610000,48,4,2,1],
    ["Apartament z otwartą kuchnią",4,0,1049000,82,22,4,4],
    ["Kameralne mieszkanie na Piaskach",5,1,359000,42,21,2,0],
    ["Mieszkanie z dwiema sypialniami",0,1,960000,69,2,3,2],
    ["Dwupoziomowe mieszkanie z tarasem",1,1,1215000,91,3,4,5],
    ["Mieszkanie z drewnianą podłogą",2,0,739000,60,34,3,3],
    ["Przytulne studio na Wildzie",3,2,2450,32,17,1,1],
    ["Mieszkanie z osobną kuchnią",4,1,3700,59,5,3,2],
    ["Spokojne mieszkanie z balkonem",5,0,2190,44,36,2,3],
    ["Kawalerka przy metrze",0,2,3100,29,30,1,6],
    ["Jasne studio na Grzegórzkach",1,2,2600,34,8,1,2],
    ["Apartament z narożnymi oknami",2,3,975000,76,26,3,4],
    ["Dwupokojowe mieszkanie na Grunwaldzie",3,1,569000,51,9,2,1],
    ["Rodzinne mieszkanie blisko morza",4,2,1390000,106,14,5,5],
    ["Mieszkanie z przestronną sypialnią",5,2,495000,66,38,3,2],
    ["Mieszkanie na ostatnim piętrze",0,3,6200,85,35,3,7],
    ["Mieszkanie w odnowionej kamienicy",1,3,915000,72,37,3,1],
    ["Apartament z dębową zabudową",2,2,649000,58,27,3,0],
    ["Mieszkanie z salonem i aneksem",3,3,3600,57,28,2,2],
  ],
  house: [
    ["Nowoczesny dom przy lesie",4,3,1890000,168,1,5,null],
    ["Dom z ogrodem na Wilanowie",0,3,2490000,212,2,6,null],
    ["Rodzinny dom z garażem",3,3,1450000,152,3,5,null],
    ["Dom z dużym ogrodem",1,3,1690000,176,5,5,null],
    ["Kameralny dom w zieleni",5,1,689000,102,6,3,null],
    ["Dom z szerokim tarasem",4,3,7900,144,7,5,null],
    ["Dom z zadaszoną werandą",2,2,899000,133,8,4,null],
    ["Dom z ogrodem i poddaszem",5,0,785000,126,9,4,null],
    ["Willa blisko terenów spacerowych",2,3,2580000,236,18,6,null],
    ["Dom na spokojnym osiedlu",3,1,6400,141,12,5,null],
    ["Niewielki dom do odświeżenia",1,3,790000,97,14,4,null],
    ["Dom z osobnym gabinetem",0,4,9700,188,21,6,null],
  ],
  plot: [
    ["Działka z otwartym widokiem",5,3,189000,1050,3,null,null],
    ["Działka przy zielonej enklawie",2,2,465000,970,7,null,null],
    ["Teren pod dom jednorodzinny",0,4,920000,1020,11,null,null],
    ["Działka blisko lasu",4,3,510000,1140,5,null,null],
    ["Działka z dobrym dojazdem",3,1,389000,845,8,null,null],
    ["Przestronna działka pod Krakowem",1,3,395000,1350,14,null,null],
    ["Działka rekreacyjna nad wodą",5,3,155000,890,4,null,null],
    ["Teren z widokiem na wzgórza",1,3,315000,1210,15,null,null],
  ],
  commercial: [
    ["Lokal biurowy z dużą witryną",0,2,8500,115,12,4,0],
    ["Kameralny lokal usługowy",1,0,649000,64,23,2,0],
    ["Biuro z częścią spotkań",2,0,5400,83,4,3,2],
    ["Lokal w nowym biurowcu",3,0,949000,108,8,4,1],
    ["Jasna przestrzeń biurowa",4,1,6100,93,7,3,3],
    ["Lokal z salą spotkań",5,0,329000,54,1,2,1],
  ],
};

const extraImages = {
  apartment: [[5,6,15,9], [29,38,25,32], [27,11,15,17], [33,39,10,21], [5,19,25,29], [32,38,15,36]],
  house: [[11,15,4,7], [29,34,25,9], [15,39,4,5], [11,22,15,34]],
  plot: [[7,8,11], [3,5,11], [8,14,7], [3,7,15]],
  commercial: [[2,4,7,1], [4,5,7,12], [1,2,5,8]],
};
const asset = (type, number) => "/images/properties/" + type + "-" + String(number).padStart(2, "0") + ".jpg";
const slugify = (text) => text.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "")
  .replaceAll("ł", "l").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const prices = new Intl.NumberFormat("pl-PL");
const amenityList = ["Balkon", "Taras", "Ogród", "Garaż / parking", "Winda", "Klimatyzacja"];
const cityGrammar = ["w Warszawie", "w Krakowie", "we Wrocławiu", "w Poznaniu", "w Gdańsku", "w Gorzowie Wielkopolskim"];

let nextId = 0;
const rows = Object.entries(inventory).flatMap(([type, items]) => items.map((item, index) => {
  const [title, cityIndex, districtIndex, price, area, photo, rooms, floor] = item;
  const [city, lat, lng, districts] = locations[cityIndex];
  const id = ++nextId;
  const plot = type === "plot";
  const house = type === "house";
  const rent = price < 20000;
  const accents = type === "commercial"
    ? ["Układ pozwala wydzielić osobną strefę do spotkań z klientami.", "Wnętrze można podzielić na kilka niezależnych stanowisk pracy."]
    : house
      ? ["Układ obejmuje dzienną część na parterze i sypialnie w spokojniejszej części domu.", "Strefa dzienna ma wygodne połączenie z częścią zewnętrzną."]
      : ["Salon i sypialnie mają czytelny układ, który daje sporo swobody przy urządzaniu.", "Strefa dzienna mieści część wypoczynkową i miejsce na stół."];
  const extras = extraImages[type][index % extraImages[type].length];
  const gallery = extras.map((number, position) => {
    if (house && (position === 1 || extras === extraImages.house[1] || extras === extraImages.house[3]) && ![4,7,11,15].includes(number)) return asset("apartment", number);
    return asset(type, number);
  });
  const cover = type === "commercial" && photo === 23 ? asset("apartment", photo) : asset(type, photo);
  const markerLat = id === 48 ? null : lat + ((id * 17) % 29 - 14) / 425;
  const markerLng = id === 48 ? null : lng + ((id * 13) % 31 - 15) / 365;
  const allowedAmenities = plot ? [] : house ? [1,2,3,5] : type === "commercial" ? [1,3,4,5] : [0,1,2,3,4,5];
  return {
    id, slug: slugify(title + " " + city), title, transaction: rent ? "rent" : "sale", type, price, area, rooms, floor,
    total_floors: plot ? null : house ? 2 : Math.max(floor + 1, 3 + id % 6),
    year_built: plot ? null : [1938, 1978, 1996, 2008, 2016, 2021, 2025][id % 7],
    market: plot ? null : id % 3 === 0 ? "primary" : "secondary",
    condition: plot ? null : ["good", "excellent", "developer", "renovation", "excellent"][id % 5],
    heating: plot ? null : house ? (id % 2 ? "Gazowe" : "Pompa ciepła") : "Miejskie",
    city, district: districts[districtIndex], latitude: markerLat, longitude: markerLng,
    images: [...new Set([cover, ...gallery])],
    description: [
      `${title} — przykładowa oferta ${rent ? "wynajmu" : "sprzedaży"} ${cityGrammar[cityIndex]}, w okolicy oznaczonej jako ${districts[districtIndex]}. Powierzchnia ${prices.format(area)} m² daje ${plot ? "miejsce na zaplanowanie zabudowy i części zielonej" : "swobodę w dopasowaniu przestrzeni do swoich potrzeb"}.`,
      plot ? "Przy wyborze działki warto sprawdzić dostęp do drogi, warunki przyłączenia mediów i dokumenty planistyczne. Mapa wskazuje orientacyjną okolicę." : accents[index % accents.length] + " Na mapie możesz sprawdzić orientacyjną okolicę i położenie względem pozostałych ofert.",
      "Zdjęcia są ilustracyjne. Dodaj ofertę do porównania, aby zestawić jej cenę, metraż i wyposażenie z innymi nieruchomościami.",
    ],
    amenities: allowedAmenities.filter((position) => (id + position * 3) % 7 < 4).map((position) => amenityList[position]),
    agent_id: (cityIndex + (index % 2)) % 4 + 1,
    created_at: new Date(Date.UTC(2026, 10, 22 - ((id + 13) % 48))).toISOString().slice(0, 10),
    featured: [1, 3, 5, 23].includes(id),
  };
}));

for (const row of rows) {
  await Promise.all(row.images.map((image) => readFile(new URL("../public" + image, import.meta.url)).then(() => undefined)));
}
const migration = await readFile(new URL("../db/001-properties.sql", import.meta.url), "utf8");
const completeGalleries = await readFile(new URL("../db/002-complete-plot-galleries.sql", import.meta.url), "utf8");
const loadRows = sql`
  INSERT INTO estatiq_properties
  SELECT * FROM jsonb_populate_recordset(NULL::estatiq_properties, ${JSON.stringify(rows)}::jsonb)
  ON CONFLICT DO NOTHING
  RETURNING id
`;
try {
  const [, inserted] = await sql.transaction([sql.query(migration), loadRows, sql.query(completeGalleries)]);
  const counts = await sql`SELECT type, count(*)::integer AS count FROM estatiq_properties GROUP BY type ORDER BY type`;
  console.log("Dodano ofert:", inserted.length);
  console.table(counts);
} catch (error) {
  console.error("Operacja Neon nie powiodła się.", error instanceof Error ? error.message : "");
  process.exitCode = 1;
}
