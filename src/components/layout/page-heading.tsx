import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, ChevronRight } from "lucide-react";

export function Breadcrumbs({ trail }: { trail: { title: string; href?: string }[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Ścieżka nawigacji">
      <Link href="/">Strona główna</Link>
      {trail.map(({ title, href }) => <span key={title}><ChevronRight size={13} />{href ? <Link href={href}>{title}</Link> : <span aria-current="page">{title}</span>}</span>)}
    </nav>
  );
}

export function PageHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="page-heading">
      <Breadcrumbs trail={[{ title }]} />
      <h1>{title}</h1>
      {children && <div className="page-intro">{children}</div>}
    </div>
  );
}

export function BrowseCta() {
  return (
    <section className="browse-cta">
      <div className="container">
        <h2>Twój kolejny adres<br className="desktop-break" /> zaczyna się tutaj.</h2>
        <Link className="btn btn-white" href="/nieruchomosci">Przeglądaj oferty <ArrowUpRight size={19} /></Link>
      </div>
    </section>
  );
}
