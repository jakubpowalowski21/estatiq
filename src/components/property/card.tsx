import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BedDouble, Layers3, MapPin, Maximize } from "lucide-react";
import { formatArea, formatPrice, listingCode, locationLabel, propertyHref } from "@/src/lib/format";
import { propertyTypes, type PropertySummary } from "@/src/types/property";
import { CompareButton, FavoriteButton } from "./actions";

export function PropertyCard({ property, variant = "standard", backTo }: {
  property: PropertySummary;
  variant?: "standard" | "featured" | "map";
  backTo?: string;
}) {
  const featured = variant === "featured";
  const href = propertyHref(property.slug) + (backTo ? "?powrot=" + encodeURIComponent(backTo) : "");
  return (
    <article className={"property-card " + variant}>
      <div className="property-media">
        <Link href={href} tabIndex={-1} aria-hidden="true">
          <Image
            src={property.cover} alt="" fill
            sizes={variant === "map" ? "160px" : featured ? "(max-width: 700px) 100vw, 52vw" : "(max-width: 700px) 100vw, (max-width: 1100px) 47vw, 36vw"}
          />
        </Link>
        <span className={"offer-badge " + (property.transaction === "rent" ? "rent" : "")}>{property.transaction === "sale" ? "Na sprzedaż" : "Do wynajęcia"}</span>
        <FavoriteButton id={property.id} compact />
      </div>
      <div className="property-body">
        <div className="property-kicker"><span>{propertyTypes[property.type].label}</span><span>{listingCode(property.id)}</span></div>
        <h3><Link href={href}>{property.title}</Link></h3>
        <p className="property-location"><MapPin size={15} />{locationLabel(property)}</p>
        <p className="property-price">{formatPrice(property.price)}{property.transaction === "rent" && <small> / mies.</small>}</p>
        <div className="property-bottom">
          <ul className="property-specs" aria-label="Parametry oferty">
            <li><Maximize size={15} />{formatArea(property.area)}</li>
            {property.rooms !== null && <li><BedDouble size={16} />{property.rooms} {property.rooms === 1 ? "pokój" : property.rooms < 5 ? "pokoje" : "pokoi"}</li>}
            {property.floor !== null && <li><Layers3 size={15} />{property.floor === 0 ? "Parter" : "Piętro " + property.floor}</li>}
          </ul>
          <div className="property-card-actions"><CompareButton id={property.id} compact /><Link className="card-link" href={href} aria-label={"Szczegóły: " + property.title}><ArrowUpRight size={17} /></Link></div>
        </div>
      </div>
    </article>
  );
}

export function PropertyGrid({ properties, backTo }: { properties: PropertySummary[]; backTo?: string }) {
  return <div className="property-grid">{properties.map((property) => <PropertyCard key={property.id} property={property} backTo={backTo} />)}</div>;
}
