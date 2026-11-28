import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/inter";
import "lenis/dist/lenis.css";
import "./globals.css";
import { Header } from "@/src/components/layout/header";
import { Footer } from "@/src/components/layout/footer";
import { ClientServices } from "@/src/components/layout/client-services";
import { siteDescription, siteUrl } from "@/src/lib/seo";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: "ESTATIQ — znajdź swój kolejny adres", template: "%s | ESTATIQ" },
  description: siteDescription,
  openGraph: { siteName: "ESTATIQ", locale: "pl_PL", type: "website", description: siteDescription, images: ["/images/hero.jpg"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl">
      <body>
        <a className="skip-link" href="#tresc">Przejdź do treści</a>
        <Header />
        <main id="tresc" tabIndex={-1}>{children}</main>
        <Footer />
        <ClientServices />
      </body>
    </html>
  );
}
