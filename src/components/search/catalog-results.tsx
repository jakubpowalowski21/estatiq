import Link from "next/link";
import { ChevronLeft, ChevronRight, LayoutGrid, Map, SearchX } from "lucide-react";
import { filterProperties, readParams, withQuery, type SearchParams } from "@/src/lib/property-filters";
import { getCatalog } from "@/src/lib/properties";
import { PageHeading } from "@/src/components/layout/page-heading";
import { PropertyCard, PropertyGrid } from "@/src/components/property/card";
import { MapView } from "@/src/components/map/map-view";
import { DesktopFilters, FilterSheet } from "./filters";
import { SortSelect } from "./sort-select";

const pageSize = 9;

function Pagination({ path, values, page, total }: { path: string; values: Record<string, string>; page: number; total: number }) {
  if (total <= 1) return null;
  const href = (target: number) => withQuery(path, { ...values, page: target === 1 ? undefined : target });
  return (
    <nav aria-label="Strony wyników" className="pagination">
      {page > 1 && <Link aria-label="Poprzednia strona" href={href(page - 1)}><ChevronLeft size={17} /></Link>}
      {Array.from({ length: total }, (_, index) => index + 1).map((number) =>
        <Link key={number} href={href(number)} aria-current={page === number ? "page" : undefined} aria-label={"Strona " + number}>{number}</Link>)}
      {page < total && <Link aria-label="Następna strona" href={href(page + 1)}><ChevronRight size={17} /></Link>}
    </nav>
  );
}

export async function CatalogResults({ searchParams, map = false }: { searchParams: Promise<SearchParams>; map?: boolean }) {
  const [raw, catalog] = await Promise.all([searchParams, getCatalog()]);
  const values = readParams(raw);
  const matched = filterProperties(catalog, values);
  const mapped = matched.filter((property) => property.latitude !== null && property.longitude !== null);
  const all = map ? mapped : matched;
  const path = map ? "/mapa" : "/nieruchomosci";
  const total = Math.max(1, Math.ceil(all.length / pageSize));
  const requestedPage = /^\d+$/.test(values.page ?? "") ? Number(values.page) : 1;
  const page = Math.min(total, Math.max(1, requestedPage));
  const backTo = withQuery(path, { ...values, page: page === 1 || map ? undefined : page });
  const displayed = map ? all : all.slice((page - 1) * pageSize, page * pageSize);
  const title = map ? "Mapa nieruchomości" : "Nieruchomości";

  return (
    <div className={"container inner-page catalog-page" + (map ? " map-page" : "")}>
      <PageHeading title={title}><p>Liczba {map ? "ofert na mapie" : "znalezionych ofert"} <strong>{all.length}</strong></p></PageHeading>
      <div className="catalog-layout">
        {!map && <DesktopFilters values={values} path={path} />}
        <div className="catalog-content">
          <div className="results-toolbar">
            <FilterSheet values={values} path={path} />
            <SortSelect values={values} path={path} />
            <nav className="view-switch" aria-label="Widok ofert">
              <Link href={withQuery("/nieruchomosci", { ...values, page: map ? undefined : values.page })} aria-current={map ? undefined : "page"}><LayoutGrid size={17} /> Lista</Link>
              <Link href={withQuery("/mapa", { ...values, page: undefined })} aria-current={map ? "page" : undefined}><Map size={17} /> Mapa</Link>
            </nav>
          </div>
          {all.length === 0 ? (
            <div className="empty-state"><SearchX size={37} /><h2>Nie znaleźliśmy nieruchomości spełniających kryteria</h2><p>Spróbuj zmienić lokalizację, zakres ceny lub pozostałe filtry.</p><Link className="btn btn-primary" href={path}>Wyczyść filtry</Link></div>
          ) : map ? (
            <div className="map-split">
              <div className="map-list" data-lenis-prevent tabIndex={0} aria-label="Lista ofert na mapie">{displayed.map((property) => <PropertyCard key={property.id} property={property} variant="map" backTo={backTo} />)}</div>
              <MapView properties={displayed} backTo={backTo} />
            </div>
          ) : (
            <><PropertyGrid properties={displayed} backTo={backTo} /><Pagination path={path} values={values} page={page} total={total} /></>
          )}
        </div>
      </div>
    </div>
  );
}
