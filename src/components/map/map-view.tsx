"use client";

import dynamic from "next/dynamic";
import type { PropertySummary } from "@/src/types/property";

const LeafletMap = dynamic(() => import("./leaflet-map"), {
  ssr: false,
  loading: () => <div className="skeleton skeleton-map" aria-busy="true" aria-label="Ładowanie mapy" />,
});

export function MapView({ properties, backTo, compact = false }: { properties: PropertySummary[]; backTo?: string; compact?: boolean }) {
  return <div className={"map-canvas" + (compact ? " compact" : "")} data-lenis-prevent aria-label={compact ? "Mapa okolicy" : "Mapa ofert"}>
    <LeafletMap properties={properties} backTo={backTo} compact={compact} />
  </div>;
}
