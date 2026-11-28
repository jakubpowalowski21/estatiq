import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { PageHeading } from "@/src/components/layout/page-heading";
import { agents } from "@/src/data/agents";
import { getCatalog } from "@/src/lib/properties";
import { pageMetadata } from "@/src/lib/seo";

export const metadata = pageMetadata("Agenci", "/agenci", "Poznaj fikcyjnych agentów ESTATIQ i przypisane im przykładowe oferty.");

export default async function AgentsPage() {
  const catalog = await getCatalog();
  return (
    <div className="container inner-page">
      <PageHeading title="Agenci"><p>Poznaj agentów ESTATIQ i przejrzyj przypisane im oferty demonstracyjne.</p></PageHeading>
      <div className="agents-grid">
        {agents.map((agent) => {
          const listings = catalog.filter((property) => property.agentId === agent.id);
          const areas = [...new Set(listings.map((property) => property.city))];
          return <article className="agent-card" key={agent.id}>
            <Link href={"/agenci/" + agent.slug} className="agent-photo" tabIndex={-1} aria-hidden="true"><Image src={agent.image} alt="" fill sizes="(max-width: 720px) 50vw, 25vw" /></Link>
            <div className="agent-card-body">
              <p>{agent.role}</p><h2><Link href={"/agenci/" + agent.slug}>{agent.name} <ArrowUpRight size={19} /></Link></h2>
              <div className="tag-row">{agent.specialties.map((area) => <span key={area}>{area}</span>)}</div>
              <p className="agent-areas"><MapPin size={16} />{areas.join(", ")}</p>
              <p>Liczba ofert <strong>{listings.length}</strong></p>
            </div>
          </article>;
        })}
      </div>
    </div>
  );
}
