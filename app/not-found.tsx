import Link from "next/link";
import { ArrowUpRight, MapPinOff } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container inner-page not-found">
      <div className="empty-state"><MapPinOff size={40} /><p className="eyebrow">Błąd 404</p><h1>Nie znaleziono tej strony</h1><p>Sprawdź adres lub wróć do listy dostępnych nieruchomości.</p><Link href="/nieruchomosci" className="btn btn-primary">Zobacz nieruchomości <ArrowUpRight size={18} /></Link></div>
    </div>
  );
}
