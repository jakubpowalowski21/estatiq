import { Building2, MessageSquareText } from "lucide-react";
import { ContactForm } from "@/src/components/contact-form";
import { PageHeading } from "@/src/components/layout/page-heading";
import { pageMetadata } from "@/src/lib/seo";

export const metadata = pageMetadata("Kontakt", "/kontakt", "Wypróbuj demonstracyjny formularz kontaktowy ESTATIQ.");

export default function ContactPage() {
  return (
    <div className="container inner-page">
      <PageHeading title="Kontakt"><p>Wypróbuj formularz kontaktowy portalu ESTATIQ.</p></PageHeading>
      <div className="contact-layout">
        <section className="contact-panel"><h2>Napisz wiadomość</h2><ContactForm buttonLabel="Wyślij" /></section>
        <aside className="contact-aside"><span className="step-icon"><MessageSquareText size={23} /></span><h2>Wersja demonstracyjna</h2><p>Formularz sprawdza poprawność pól w przeglądarce. Użyj przykładowego imienia, adresu i wiadomości.</p><p><Building2 size={17} /> ESTATIQ · portal nieruchomości</p></aside>
      </div>
    </div>
  );
}
