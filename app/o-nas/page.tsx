import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, LayoutList, Scale } from "lucide-react";
import { Breadcrumbs, BrowseCta } from "@/src/components/layout/page-heading";
import { pageMetadata } from "@/src/lib/seo";

export const metadata = pageMetadata("O nas", "/o-nas", "Poznaj ideę ESTATIQ, demonstracyjnego portalu z wyszukiwarką i porównywarką nieruchomości.");

const benefits = [
  { title: "Przejrzystość", icon: LayoutList, text: "Metraż, cena i wyposażenie w jednym widoku. W każdej ofercie znajdziesz parametry odpowiednie dla jej rodzaju." },
  { title: "Wygoda", icon: Compass, text: "Wyszukaj ofertę po dzielnicy lub otwórz mapę. Zapisz interesujące miejsca i wróć do nich, kiedy chcesz." },
  { title: "Porównywanie", icon: Scale, text: "Zestaw do trzech nieruchomości i zobacz, gdzie różnią się ceną, układem oraz udogodnieniami." },
];

export default function AboutPage() {
  return (
    <>
      <div className="container inner-page about-page">
        <Breadcrumbs trail={[{ title: "O nas" }]} />
        <section className="about-hero">
          <div className="about-image"><Image src="/images/properties/house-01.jpg" alt="Elewacja nowoczesnego domu z dużymi przeszkleniami" fill sizes="(max-width: 700px) 95vw, 48vw" preload /></div>
          <div className="about-copy"><p className="eyebrow"><span /> O ESTATIQ</p><h1>Nieruchomości.<br /> Prościej.</h1><p>ESTATIQ to demonstracyjny portal, w którym możesz przejść od pierwszego wyszukiwania do porównania wybranych nieruchomości.</p></div>
        </section>
        <section className="about-mission"><h2>Po co powstał ESTATIQ?</h2><p>Chcieliśmy pokazać, jak przejrzysty katalog może uporządkować poszukiwanie mieszkania, domu, działki lub lokalu. Przygotowaliśmy fikcyjne ogłoszenia z różnych miast, na których można wypróbować wyszukiwarkę, galerię, mapę i kontakt demonstracyjny.</p></section>
        <div className="how-grid">{benefits.map(({ icon: Icon, title, text }) => <article key={title}><span className="step-icon"><Icon size={24} /></span><h3>{title}</h3><p>{text}</p></article>)}</div>
        <section className="about-mission"><h2>Wypróbuj portal</h2><p>Wybierz miasto lub typ nieruchomości, a potem dopasuj budżet i metraż. Oferty z zaznaczoną lokalizacją możesz zobaczyć również na mapie.</p><Link className="text-link" href="/mapa">Zobacz mapę <ArrowUpRight size={18} /></Link></section>
      </div>
      <BrowseCta />
    </>
  );
}
