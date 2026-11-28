export function CatalogSkeleton({ map = false }: { map?: boolean }) {
  return (
    <div className="container pending-catalog" aria-busy="true" aria-label="Ładowanie nieruchomości">
      <div className="skeleton skeleton-title" />
      {map ? <div className="skeleton skeleton-map" /> : <div className="property-grid">{[1, 2, 3].map((id) => <div key={id} className="skeleton skeleton-card" />)}</div>}
    </div>
  );
}
