import { ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";
import { Brand } from "@/src/components/layout/header";
import { propertyTypes } from "@/src/types/property";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand"><Brand /><p>Przestrzeń, w której zaczyna się Twój kolejny adres.</p></div>
          <div><h2>Nieruchomości</h2>{Object.values(propertyTypes).map((type) => <Link key={type.value} href={"/nieruchomosci?typ=" + type.value}>{type.plural}</Link>)}</div>
          <div><h2>Informacje</h2><Link href="/o-nas">O nas</Link><Link href="/agenci">Agenci</Link><Link href="/poradnik">Poradnik</Link><Link href="/polityka-prywatnosci">Polityka prywatności</Link></div>
          <div><h2>Kontakt</h2><Link href="/kontakt"><Mail size={16} /> Formularz kontaktowy</Link><Link href="/mapa">Zobacz mapę ofert <ArrowUpRight size={15} /></Link></div>
        </div>
        <div className="footer-bottom"><span>© ESTATIQ</span><p>ESTATIQ to projekt demonstracyjny. Wszystkie oferty, agenci i dane kontaktowe są fikcyjne.</p></div>
      </div>
    </footer>
  );
}
