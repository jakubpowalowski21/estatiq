import { ArticleCard } from "@/src/components/article-card";
import { PageHeading } from "@/src/components/layout/page-heading";
import { articles } from "@/src/data/articles";
import { pageMetadata } from "@/src/lib/seo";

export const metadata = pageMetadata("Poradnik", "/poradnik", "Artykuły o kupnie, wynajmie i sprzedaży nieruchomości.");

export default function GuidesPage() {
  return <div className="container inner-page"><PageHeading title="Poradnik"><p>Jak szukać, oglądać i porównywać nieruchomości.</p></PageHeading><div className="stories-grid">{articles.map((article) => <ArticleCard key={article.slug} article={article} />)}</div></div>;
}
