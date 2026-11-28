# ESTATIQ

Polskojęzyczny portal demonstracyjny z wyszukiwarką mieszkań, domów, działek i lokali. Katalog zawiera 48 fikcyjnych ofert w sześciu miastach. Ulubione i porównanie maksymalnie trzech ofert są zapisywane lokalnie w przeglądarce. Formularze kontaktowe służą wyłącznie do demonstracji.

## Uruchomienie

1. Zainstaluj zależności przez `npm ci`.
2. W pliku `.env.local` ustaw wartości z projektu Neon. Wzór zawiera `.env.example`. `DATABASE_URL` jest bezpośrednim adresem do skryptu inicjalizującego, a `DATABASE_URL_POOLED` to adres używany przez serwer aplikacji.
3. Uruchom `npm run db:seed`, aby utworzyć tabelę `estatiq_properties` i załadować 48 ofert. Ponowne uruchomienie zachowuje istniejące rekordy.
4. Uruchom `npm run dev` i otwórz [lokalny portal](http://localhost:3000).

Aplikacja pobiera oferty z Neon po stronie serwera. Dostęp do bazy jest potrzebny także przy `npm run build`, ponieważ strony ofert i mapa witryny są generowane statycznie. `npm run start` uruchamia lokalny podgląd kompilacji produkcyjnej.

## Wdrożenie na Vercel

1. Zaimportuj repozytorium i wybierz preset **Next.js**. Ustaw katalog główny na katalog zawierający `package.json`.
2. W ustawieniach projektu dodaj `DATABASE_URL_POOLED` z Neon do środowisk, które mają działać, np. Production i Preview. Adres jest potrzebny podczas kompilacji i działania witryny. Przy istniejącym katalogu w Neon nie trzeba ponownie inicjalizować bazy.
3. Wdróż projekt z domyślną komendą kompilacji. Adresy kanoniczne i mapa witryny korzystają z domeny produkcyjnej Vercel. Możesz podać własny adres z `https://` przez `NEXT_PUBLIC_SITE_URL`.

## Zdjęcia i mapa

Fotografie architektury i wnętrz pochodzą z [Unsplash](https://unsplash.com/license) i [Pexels](https://www.pexels.com/license/). Są ilustracjami przykładowych ofert. Portrety w profilach agentów mają charakter ilustracyjny. Mapa wykorzystuje [OpenStreetMap](https://www.openstreetmap.org/copyright).
