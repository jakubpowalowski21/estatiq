import { PageHeading } from "@/src/components/layout/page-heading";
import { pageMetadata } from "@/src/lib/seo";

export const metadata = pageMetadata("Polityka prywatności", "/polityka-prywatnosci", "Informacje o danych i działaniu demonstracyjnego portalu ESTATIQ.");

export default function PrivacyPage() {
  return (
    <div className="container inner-page">
      <PageHeading title="Polityka prywatności"><p>Informacje o wersji demonstracyjnej ESTATIQ.</p></PageHeading>
      <div className="prose-page">
        <section><h2>Katalog demonstracyjny</h2><p>Oferty, dane kontaktowe i profile agentów są fikcyjne. Fotografie nieruchomości służą ilustracji, a punkty na mapie przedstawiają przybliżone lokalizacje.</p></section>
        <section><h2>Ulubione i porównywarka</h2><p>Identyfikatory wybranych ofert zapisujemy w pamięci lokalnej przeglądarki. Dane pozostają na używanym urządzeniu. Możesz usunąć wybór w portalu lub wyczyścić dane witryny w ustawieniach przeglądarki.</p></section>
        <section><h2>Formularze</h2><p>Walidacja formularzy odbywa się w przeglądarce. Treść demonstracyjnego formularza nie jest zapisywana ani wysyłana.</p></section>
        <section><h2>Mapa</h2><p>Widok mapy pobiera kafelki z OpenStreetMap. Gdy otwierasz mapę, przeglądarka łączy się z serwerem OpenStreetMap, aby wyświetlić wybrany obszar. <a href="https://osmfoundation.org/wiki/Privacy_Policy" rel="noreferrer">Polityka prywatności OpenStreetMap</a>.</p></section>
      </div>
    </div>
  );
}
