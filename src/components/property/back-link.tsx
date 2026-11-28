"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export function BackLink({ readQuery = true }: { readQuery?: boolean }) {
  return readQuery ? <QueryBackLink /> : <Link className="back-link" href="/nieruchomosci"><ArrowLeft size={17} /> Wróć do wyników</Link>;
}

function QueryBackLink() {
  const requested = useSearchParams().get("powrot");
  const path = requested && /^\/(nieruchomosci|mapa)(\?[^#]*)?$/.test(requested) ? requested : "/nieruchomosci";
  return <Link className="back-link" href={path}><ArrowLeft size={17} /> Wróć do wyników</Link>;
}
