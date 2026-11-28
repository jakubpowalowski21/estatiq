import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BedDouble, Building2, CalendarDays, Check, ChevronDown, Layers3, MapPin, Maximize } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Breadcrumbs } from "@/src/components/layout/page-heading";
import { MapView } from "@/src/components/map/map-view";
import { CompareButton, FavoriteButton, ShareButton } from "@/src/components/property/actions";
import { BackLink } from "@/src/components/property/back-link";
import { PropertyContact } from "@/src/components/property/contact-dialog";
import { PropertyGrid } from "@/src/components/property/card";
import { Gallery } from "@/src/components/property/gallery";
import { findAgent } from "@/src/data/agents";
import { formatArea, formatPrice, listingCode, locationLabel, propertyHref } from "@/src/lib/format";
import { getCatalog, getProperty, similarProperties } from "@/src/lib/properties";
import { pageMetadata, siteUrl, structuredData } from "@/src/lib/seo";
import { amenities, conditions, markets, propertyTypes, type Property } from "@/src/types/property";

type Props = { params: Promise<{ slug: string }> };
const amenityLabels = new Set<string>(amenities);

export async function generateStaticParams() {
  return (await getCatalog()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const property = await getProperty((await params).slug);
  if (!property) return {};
  return pageMetadata(property.title + " — " + property.city, propertyHref(property.slug),
    propertyTypes[property.type].label + " · " + locationLabel(property) + " · " + formatArea(property.area) + " · " + formatPrice(property.price) + ". Sprawdź szczegóły oferty demonstracyjnej.", property.cover);
}

function PropertyParameters({ property }: { property: Property }) {
  const highlights = [
    { icon: Maximize, label: "Powierzchnia", value: formatArea(property.area) },
    { icon: BedDouble, label: "Pokoje", value: property.rooms },
    { icon: Layers3, label: "Piętro", value: property.floor === 0 ? "Parter" : property.floor },
    { icon: CalendarDays, label: "Rok budowy", value: property.yearBuilt },
  ];
  const entries = [
    ["Typ nieruchomości", propertyTypes[property.type].label],
    ["Transakcja", property.transaction === "sale" ? "Sprzedaż" : "Wynajem"],
    ["Liczba kondygnacji", property.totalFloors],
    ["Rynek", property.market && markets[property.market]],
    ["Stan", property.condition && conditions[property.condition]],
    ["Ogrzewanie", property.heating],
    ["Parking", property.amenities.includes("Garaż / parking") ? "Dostępny" : null],
  ];
  return (
    <section className="detail-section" aria-labelledby="parameters">
      <h2 id="parameters">Najważniejsze parametry</h2>
      <dl className="detail-highlights">{highlights.filter(({ value }) => value !== null).map(({ icon: Icon, label, value }) =>
        <div key={label}><Icon size={22} /><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <dl className="parameter-table">{entries.filter(([, value]) => value !== null).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </section>
  );
}

export default async function PropertyPage({ params }: Props) {
  const { slug } = await params;
  const [property, catalog] = await Promise.all([getProperty(slug), getCatalog()]);
  if (!property) notFound();
  const agent = findAgent(property.agentId);
  const similar = similarProperties(property, catalog);
  const validAmenities = property.amenities.filter((item) => amenityLabels.has(item));

  const listingData = structuredData({
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.title,
    url: new URL(propertyHref(property.slug), siteUrl).href,
    image: property.images.map((image) => new URL(image, siteUrl).href),
    description: property.description[0],
    datePosted: property.createdAt,
  });

  return (
    <div className="container inner-page detail-page">
      <Breadcrumbs trail={[{ title: "Nieruchomości", href: "/nieruchomosci" }, { title: property.title }]} />
      <div className="detail-heading">
        <div>
          <div className="detail-kicker"><span className={"offer-badge " + (property.transaction === "rent" ? "rent" : "")}>{property.transaction === "sale" ? "Na sprzedaż" : "Do wynajęcia"}</span><span>{listingCode(property.id)}</span></div>
          <h1>{property.title}</h1>
          <p><MapPin size={19} /> {locationLabel(property)}</p>
        </div>
        <Suspense fallback={<BackLink readQuery={false} />}><BackLink /></Suspense>
      </div>
      <div className="detail-actions"><FavoriteButton id={property.id} /><CompareButton id={property.id} /><ShareButton /></div>
      <Gallery title={property.title} images={property.images} />
      <div className="detail-columns">
        <div>
          <PropertyParameters property={property} />
          <section className="detail-section">
            <h2>Opis nieruchomości</h2>
            <p>{property.description[0]}</p>
            {property.description.length > 1 && <details className="description-more">
              <summary><span className="label-closed">Pokaż więcej</span><span className="label-open">Pokaż mniej</span> <ChevronDown size={17} /></summary>
              {property.description.slice(1).map((text) => <p key={text}>{text}</p>)}
            </details>}
          </section>
          {!!validAmenities.length && <section className="detail-section"><h2>Udogodnienia</h2><ul className="amenity-list">{validAmenities.map((item) => <li key={item}><Check size={17} />{item}</li>)}</ul></section>}
          {property.latitude !== null && property.longitude !== null && <section className="detail-section">
            <h2>Lokalizacja</h2><p><MapPin size={17} /> {locationLabel(property)} · przybliżony punkt na mapie</p>
            <MapView properties={[property]} compact />
          </section>}
          {agent && <section className="detail-section">
            <h2>Agent</h2>
            <div className="agent-inline"><Image src={agent.image} width={90} height={90} alt={agent.name} /><div><h3>{agent.name}</h3><p>{agent.role}</p><p>{agent.email} · {agent.phone}</p></div><Link className="btn btn-outline" href={"/agenci/" + agent.slug}>Zobacz profil <ArrowUpRight size={17} /></Link></div>
          </section>}
        </div>
        <aside className="detail-aside">
          <div className="price-panel">
            <p className="price-panel-label">Cena {property.transaction === "rent" ? "wynajmu" : "sprzedaży"}</p>
            <p className="detail-price">{formatPrice(property.price)}{property.transaction === "rent" && <small> / mies.</small>}</p>
            <p className="price-per-area">{formatPrice(property.price / property.area)} / m²{property.transaction === "rent" ? " / mies." : ""}</p>
            {agent && <Link className="panel-agent" href={"/agenci/" + agent.slug}><Image src={agent.image} width={48} height={48} alt="" /><span><b>{agent.name}</b><small>{agent.role}</small></span><ArrowUpRight size={16} /></Link>}
            <PropertyContact title={property.title} />
            <p className="demo-caption"><Building2 size={15} /> Oferta demonstracyjna</p>
          </div>
        </aside>
      </div>
      {!!similar.length && <section className="detail-related"><div className="section-heading"><div><h2>Podobne oferty</h2></div></div><PropertyGrid properties={similar} /></section>}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: listingData }} />
    </div>
  );
}
