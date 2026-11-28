import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { notFound } from "next/navigation";
import { agents } from "@/src/data/agents";
import { ContactForm } from "@/src/components/contact-form";
import { Breadcrumbs } from "@/src/components/layout/page-heading";
import { PropertyGrid } from "@/src/components/property/card";
import { getCatalog } from "@/src/lib/properties";
import { pageMetadata } from "@/src/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return agents.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const profile = agents.find((item) => item.slug === slug);
  return profile ? pageMetadata(profile.name, "/agenci/" + profile.slug, profile.bio, profile.image) : {};
}

export default async function AgentPage({ params }: Props) {
  const { slug } = await params;
  const agent = agents.find((profile) => profile.slug === slug);
  if (!agent) notFound();
  const listings = (await getCatalog()).filter((property) => property.agentId === agent.id);
  const areas = [...new Set(listings.map((property) => property.city))];

  return (
    <div className="container inner-page">
      <Breadcrumbs trail={[{ title: "Agenci", href: "/agenci" }, { title: agent.name }]} />
      <section className="agent-hero">
        <div className="agent-hero-photo"><Image src={agent.image} alt={agent.name + " — portret ilustracyjny"} fill preload sizes="(max-width: 700px) 90vw, 32vw" /></div>
        <div className="agent-hero-copy">
          <p className="eyebrow"><span /> {agent.role}</p><h1>{agent.name}</h1><p>{agent.bio}</p>
          <div className="tag-row">{agent.specialties.map((item) => <span key={item}>{item}</span>)}</div>
          <div className="agent-contact-info"><p><MapPin size={18} /> {areas.join(", ")}</p><p><Mail size={18} /> {agent.email}</p><p><Phone size={18} /> {agent.phone}</p></div>
        </div>
      </section>
      <section className="agent-listings"><div className="section-heading"><div><h2>Oferty agenta</h2><p>Liczba ofert <strong>{listings.length}</strong></p></div></div><PropertyGrid properties={listings} /></section>
      <section className="agent-form"><div><h2>Skontaktuj się z agentem</h2><p>Wypróbuj formularz na tym profilu demonstracyjnym.</p></div><ContactForm /></section>
    </div>
  );
}
