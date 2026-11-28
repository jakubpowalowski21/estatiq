import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { publicationDate } from "@/src/lib/format";
import type { Article } from "@/src/data/articles";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="story-card">
      <Link href={"/poradnik/" + article.slug} className="story-image" tabIndex={-1} aria-hidden="true">
        <Image src={article.image} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 45vw, 33vw" />
      </Link>
      <div className="story-body">
        <div className="story-meta"><span>{article.category}</span><time dateTime={article.date}>{publicationDate(article.date)}</time></div>
        <h3><Link href={"/poradnik/" + article.slug}>{article.title}<ArrowUpRight size={19} /></Link></h3>
      </div>
    </article>
  );
}
