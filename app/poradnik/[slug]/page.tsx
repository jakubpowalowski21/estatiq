import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/src/components/article-card";
import { Breadcrumbs } from "@/src/components/layout/page-heading";
import { articles } from "@/src/data/articles";
import { normalize, publicationDate } from "@/src/lib/format";
import { pageMetadata, siteUrl, structuredData } from "@/src/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return articles.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  return article ? pageMetadata(article.title, "/poradnik/" + article.slug, article.intro, article.image) : {};
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  const related = articles.filter((item) => item.slug !== slug).sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category)).slice(0, 3);
  const sections = article.sections.map(([title, text]) => ({ title, text, id: normalize(title).replaceAll(" ", "-") }));
  const data = structuredData({ "@context": "https://schema.org", "@type": "Article", headline: article.title, description: article.intro, image: new URL(article.image, siteUrl).href, datePublished: article.date, author: { "@type": "Organization", name: "ESTATIQ" } });

  return (
    <article className="container inner-page guide-detail">
      <Breadcrumbs trail={[{ title: "Poradnik", href: "/poradnik" }, { title: article.title }]} />
      <div className="guide-heading">
        <div className="story-meta"><span>{article.category}</span><time dateTime={article.date}>{publicationDate(article.date)}</time></div>
        <h1>{article.title}</h1><p>{article.intro}</p>
      </div>
      <div className="guide-cover"><Image src={article.image} alt="" fill preload sizes="(max-width: 780px) 95vw, 88vw" /></div>
      <div className="guide-body">
        <nav className="guide-toc" aria-label="Spis treści"><h2>Spis treści</h2><ol>{sections.map(({ title, id }) => <li key={id}><Link href={"#" + id}>{title}</Link></li>)}</ol></nav>
        <div className="guide-text">{sections.map(({ title, text, id }) => <section id={id} key={id}><h2>{title}</h2><p>{text}</p></section>)}</div>
      </div>
      <section className="detail-related"><div className="section-heading"><h2>Przeczytaj także</h2></div><div className="stories-grid">{related.map((item) => <ArticleCard key={item.slug} article={item} />)}</div></section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: data }} />
    </article>
  );
}
