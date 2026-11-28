"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Heart, Scale, Trash2, X } from "lucide-react";
import { PropertyGrid } from "./card";
import { formatArea, formatPrice, locationLabel, propertyHref } from "@/src/lib/format";
import { useComparison, useFavorites } from "@/src/store/saved";
import { amenities, conditions, markets, propertyTypes, type PropertySummary } from "@/src/types/property";

const missing = "Brak danych";
const dataRows: { title: string; value: (property: PropertySummary) => string }[] = [
  { title: "Transakcja", value: (property) => property.transaction === "sale" ? "Sprzedaż" : "Wynajem" },
  { title: "Typ", value: (property) => propertyTypes[property.type].label },
  { title: "Lokalizacja", value: locationLabel },
  { title: "Cena", value: (property) => formatPrice(property.price) + (property.transaction === "rent" ? " / mies." : "") },
  { title: "Cena za m²", value: (property) => formatPrice(property.price / property.area) + " / m²" + (property.transaction === "rent" ? " / mies." : "") },
  { title: "Powierzchnia", value: (property) => formatArea(property.area) },
  { title: "Pokoje", value: (property) => property.rooms?.toString() ?? missing },
  { title: "Piętro", value: (property) => property.floor === 0 ? "Parter" : property.floor?.toString() ?? missing },
  { title: "Rok budowy", value: (property) => property.yearBuilt?.toString() ?? missing },
  { title: "Rynek", value: (property) => property.market ? markets[property.market] : missing },
  { title: "Stan", value: (property) => property.condition ? conditions[property.condition] : missing },
  ...amenities.map((title) => ({ title, value: (property: PropertySummary) => property.type === "plot" ? missing : property.amenities.includes(title) ? "Tak" : "Nie" })),
];

export function SavedProperties({ catalog, compare = false }: { catalog: PropertySummary[]; compare?: boolean }) {
  const favorites = useFavorites((state) => state.ids);
  const comparison = useComparison((state) => state.ids);
  const clear = useComparison((state) => state.clear);
  const remove = useComparison((state) => state.toggle);
  const lookup = new Map(catalog.map((property) => [property.id, property]));
  const properties = (compare ? comparison : favorites).flatMap((id) => {
    const property = lookup.get(id);
    return property ? [property] : [];
  });
  const Icon = compare ? Scale : Heart;

  if (properties.length === 0) return (
    <div className="empty-state"><Icon size={38} /><h2>{compare ? "Brak ofert do porównania" : "Nie masz jeszcze ulubionych ofert"}</h2>
      <p>{compare ? "Dodaj od jednej do trzech nieruchomości, aby zobaczyć ich parametry obok siebie." : "Kliknij serce przy nieruchomości, aby zapisać ją na później."}</p>
      <Link href="/nieruchomosci" className="btn btn-primary">Przeglądaj oferty <ArrowUpRight size={17} /></Link>
    </div>
  );

  if (!compare) return <PropertyGrid properties={properties} />;

  return (
    <div className="comparison">
      <div className="comparison-toolbar">
        <p>{properties.length > 1 ? "Podświetlone są wiersze z różnymi wartościami." : "Dodaj kolejną ofertę, aby zobaczyć różnice."}</p>
        <button type="button" className="btn btn-outline" onClick={clear}><Trash2 size={17} /> Wyczyść porównanie</button>
      </div>
      <div className="comparison-scroll" tabIndex={0} role="region" aria-label="Tabela porównania ofert" data-lenis-prevent>
        <table>
          <caption className="sr-only">Porównanie nieruchomości</caption>
          <thead><tr><th scope="col">Parametr</th>
            {properties.map((property) => <th scope="col" key={property.id}>
              <div className="comparison-cover"><Image src={property.cover} alt="" fill sizes="320px" /><button className="icon-btn" type="button" onClick={() => remove(property.id)} aria-label={"Usuń z porównania: " + property.title}><X size={17} /></button></div>
              <Link href={propertyHref(property.slug)}>{property.title}<ArrowUpRight size={16} /></Link>
            </th>)}
          </tr></thead>
          <tbody>{dataRows.map(({ title, value }) => {
            const values = properties.map(value);
            const differs = new Set(values).size > 1;
            return <tr key={title} className={differs ? "comparison-difference" : undefined}><th scope="row">{title}{differs && <span className="sr-only"> — różne wartości</span>}</th>
              {properties.map((property, index) => <td key={property.id}>{values[index]}</td>)}
            </tr>;
          })}</tbody>
        </table>
      </div>
    </div>
  );
}
