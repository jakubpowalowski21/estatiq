"use client";

import { divIcon, latLngBounds, type LatLngTuple } from "leaflet";
import { MapContainer, Marker, Popup, TileLayer, useMap, useMapEvents } from "react-leaflet";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { formatPrice, locationLabel, propertyHref } from "@/src/lib/format";
import type { PropertySummary } from "@/src/types/property";
import { FavoriteButton } from "@/src/components/property/actions";
import "leaflet/dist/leaflet.css";

type Location = PropertySummary & { latitude: number; longitude: number };
const poland: LatLngTuple = [52.08, 19.42];
const location = (property: Location): LatLngTuple => [property.latitude, property.longitude];

function FitMap({ points, compact }: { points: Location[]; compact: boolean }) {
  const map = useMap();
  useEffect(() => {
    if (!points.length) map.setView(poland, 6);
    else if (points.length === 1) map.setView(location(points[0]), compact ? 14 : 12);
    else map.fitBounds(latLngBounds(points.map(location)), { padding: [45, 50], maxZoom: 13 });
  }, [points, map, compact]);
  return null;
}

function MapMarkers({ points, backTo, compact }: { points: Location[]; backTo?: string; compact: boolean }) {
  const map = useMap();
  const [zoom, setZoom] = useState(map.getZoom());
  useMapEvents({ zoomend: () => setZoom(map.getZoom()) });
  const groups = new Map<string, Location[]>();
  for (const point of points) {
    const pixel = map.project(location(point), zoom);
    const key = zoom >= 13 || compact ? String(point.id) : Math.floor(pixel.x / 74) + ":" + Math.floor(pixel.y / 50);
    const group = groups.get(key) ?? [];
    group.push(point);
    groups.set(key, group);
  }

  return [...groups].map(([key, group]) => {
    const [point] = group;
    if (group.length > 1) {
      const center = latLngBounds(group.map(location)).getCenter();
      return <Marker key={key} position={center} title={group.length + " ofert, przybliż mapę"} icon={divIcon({ className: "map-marker", html: '<span class="map-cluster">' + group.length + '</span>', iconSize: [42, 42], iconAnchor: [21, 21] })}
        eventHandlers={{ click: () => map.fitBounds(latLngBounds(group.map(location)), { maxZoom: Math.min(16, zoom + 3), padding: [45, 50] }) }} />;
    }
    const label = compact ? "Okolica nieruchomości" : formatPrice(point.price);
    const width = compact ? 150 : 102;
    return (
      <Marker key={point.id} position={location(point)} title={point.title} icon={divIcon({ className: "map-marker", html: '<span class="map-price">' + label + '</span>', iconSize: [width, 32], iconAnchor: [width / 2, 34], popupAnchor: [0, -30] })}>
        {!compact && <Popup>
          <div className="map-popup-card">
            <div className="map-popup-photo"><Image src={point.cover} fill sizes="220px" alt="" /><FavoriteButton id={point.id} compact /></div>
            <Link href={propertyHref(point.slug) + (backTo ? "?powrot=" + encodeURIComponent(backTo) : "")}>{point.title}</Link>
            <p>{locationLabel(point)}</p>
            <strong>{formatPrice(point.price)}{point.transaction === "rent" ? " / mies." : ""}</strong>
          </div>
        </Popup>}
      </Marker>
    );
  });
}

export default function LeafletMap({ properties, backTo, compact }: { properties: PropertySummary[]; backTo?: string; compact: boolean }) {
  const points = useMemo(() => properties.filter((property): property is Location =>
    property.latitude !== null && property.longitude !== null), [properties]);

  return (
    <MapContainer center={poland} zoom={6} minZoom={4} maxZoom={19} scrollWheelZoom={!compact} className="leaflet-view">
      <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' />
      <FitMap points={points} compact={compact} />
      <MapMarkers points={points} backTo={backTo} compact={compact} />
    </MapContainer>
  );
}
