import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Compass, Heart, MapPin, MessageSquareText, MoveDown, Search } from "lucide-react";
import { Suspense } from "react";
import { ArticleCard } from "@/src/components/article-card";
import { CatalogSkeleton } from "@/src/components/layout/loading";
import { BrowseCta } from "@/src/components/layout/page-heading";
import { PropertyCard } from "@/src/components/property/card";
import { HeroSearch } from "@/src/components/search/hero-search";
import { articles } from "@/src/data/articles";
import { withQuery } from "@/src/lib/property-filters";
import { getCatalog } from "@/src/lib/properties";
import { pageMetadata, siteDescription } from "@/src/lib/seo";
import { cities, propertyTypes, type PropertySummary } from "@/src/types/property";

export const metadata = pageMetadata("Znajdź swój kolejny adres", "/", siteDescription, "/images/hero.jpg");
const steps = [
  { icon: Search, title: "Znajdź nieruchomość", text: "Zawęź wyniki do lokalizacji, budżetu i metrażu, które Ci odpowiadają." },
  { icon: Heart, title: "Zapisz lub porównaj", text: "Wróć do ulubionych ofert lub zestaw ze sobą do trzech nieruchomości." },
  { icon: MessageSquareText, title: "Sprawdź szczegóły", text: "Obejrzyj galerię, poznaj okolicę i wypróbuj kontakt z agentem." },
];

function offerCount(count: number) {
  return count + " " + (count === 1 ? "oferta" : [2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100) ? "oferty" : "ofert");
}

async function FeaturedProperties() {
  const catalog = await getCatalog();
  const featuredOrder = [1, 23, 3, 5];
  const featured = catalog.filter((property) => property.featured)
    .sort((a, b) => featuredOrder.indexOf(a.id) - featuredOrder.indexOf(b.id)).slice(0, 4);
  return (
    <div className="featured-grid">
      {featured.map((property, index) => <PropertyCard key={property.id} property={property} variant={index === 0 ? "featured" : "standard"} />)}
    </div>
  );
}

function categoryCount(catalog: PropertySummary[], city: string) {
  return offerCount(catalog.filter((property) => property.city === city).length);
}

async function PopularCities() {
  const catalog = await getCatalog();
  return <div className="cities-list">{cities.map(({ name, value }) => (
    <Link key={value} href={withQuery("/nieruchomosci", { miasto: value })}>
      <span className="city-name"><MapPin size={20} />{name}</span>
      <span className="city-count">{categoryCount(catalog, name)}</span>
      <span className="city-arrow"><ArrowUpRight size={18} /></span>
    </Link>
  ))}</div>;
}

export default function Home() {
  return (
    <>
      <section className="hero-wrap" aria-labelledby="hero-title">
        <div className="home-hero">
          <Image className="home-hero-image" src="/images/hero.jpg" alt="" fill sizes="100vw" preload />
          <div className="home-hero-shade" />
          <div className="hero-content">
            <p className="hero-eyebrow"><span /> Portal nieruchomości</p>
            <h1 id="hero-title">Znajdź przestrzeń,<br className="desktop-break" /> do której pasujesz.</h1>
            <p className="hero-summary">Mieszkania, domy i wyjątkowe miejsca. Wszystko w jednym miejscu.</p>
          </div>
          <a className="hero-scroll" href="#wybrane" aria-label="Przejdź do wybranych nieruchomości"><MoveDown size={20} /></a>
        </div>
        <HeroSearch />
      </section>

      <section className="container home-section home-featured" id="wybrane">
        <div className="section-heading">
          <div><p className="eyebrow"><span /> Wyróżnione oferty</p><h2>Wybrane dla Ciebie</h2></div>
          <Link className="btn btn-outline" href="/nieruchomosci">Zobacz wszystkie oferty <ArrowUpRight size={18} /></Link>
        </div>
        <Suspense fallback={<CatalogSkeleton />}><FeaturedProperties /></Suspense>
      </section>

      <section className="category-section home-section">
        <div className="container">
          <div className="section-heading"><div><p className="eyebrow"><span /> Wybierz kategorię</p><h2>Odkrywaj według typu</h2></div></div>
          <div className="category-grid">
            {Object.values(propertyTypes).map(({ plural, value, image }) => (
              <Link className="category-tile" key={value} href={withQuery("/nieruchomosci", { typ: value })}>
                <Image src={image} alt="" fill sizes="(max-width: 720px) 50vw, 25vw" />
                <span className="category-label"><span>{plural}</span><span className="category-arrow"><ArrowUpRight size={19} /></span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container home-section cities-section">
        <div className="cities-description">
          <p className="eyebrow"><span /> Lokalizacje</p>
          <h2>Popularne<br /> lokalizacje</h2>
          <p>Zobacz oferty w wybranym mieście albo odkryj na mapie, co znajduje się w okolicy.</p>
          <Link href="/mapa" className="text-link"><Compass size={18} /> Otwórz mapę <ArrowRight size={17} /></Link>
        </div>
        <Suspense fallback={<div className="skeleton skeleton-map" aria-label="Ładowanie lokalizacji" />}><PopularCities /></Suspense>
      </section>

      <section className="how-section home-section">
        <div className="container">
          <div className="section-heading"><div><h2>Jak działa ESTATIQ?</h2></div></div>
          <ol className="how-grid">{steps.map(({ icon: Icon, title, text }) => <li key={title}><span className="step-icon"><Icon size={24} /></span><h3>{title}</h3><p>{text}</p></li>)}</ol>
        </div>
      </section>

      <section className="container home-section">
        <div className="section-heading"><div><p className="eyebrow"><span /> Wiedza przed decyzją</p><h2>Poradnik</h2></div><Link className="btn btn-outline" href="/poradnik">Wszystkie artykuły <ArrowUpRight size={18} /></Link></div>
        <div className="stories-grid">{articles.slice(0, 3).map((article) => <ArticleCard key={article.slug} article={article} />)}</div>
      </section>
      <BrowseCta />
    </>
  );
}
