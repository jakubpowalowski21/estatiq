"use client";

import { ArrowRight, Building2, Heart, Menu, Scale } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Dialog, DialogPanel } from "@/src/components/ui/dialog";
import { useComparison, useFavorites } from "@/src/store/saved";

const links = [
  ["Nieruchomości", "/nieruchomosci"],
  ["Mapa", "/mapa"],
  ["Agenci", "/agenci"],
  ["Poradnik", "/poradnik"],
  ["O nas", "/o-nas"],
];

export function Brand() {
  return <Link href="/" className="brand" aria-label="ESTATIQ, strona główna"><span className="brand-icon"><Building2 size={21} strokeWidth={1.85} /></span><span>ESTATIQ<span className="brand-dot">.</span></span></Link>;
}

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const favoriteCount = useFavorites((state) => state.ids.length);
  const compareCount = useComparison((state) => state.ids.length);
  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Menu główne">
          {links.map(([label, href]) => <Link key={href} href={href} aria-current={active(href) ? "page" : undefined}>{label}</Link>)}
        </nav>
        <div className="header-actions">
          <Link className="nav-action" href="/ulubione" aria-label={"Ulubione (" + favoriteCount + ")"} aria-current={active("/ulubione") ? "page" : undefined}>
            <Heart size={19} /><span className="nav-action-label">Ulubione</span>{favoriteCount > 0 && <span className="nav-count">{favoriteCount}</span>}
          </Link>
          <Link className="nav-action" href="/porownaj" aria-label={"Porównaj (" + compareCount + ")"} aria-current={active("/porownaj") ? "page" : undefined}>
            <Scale size={19} /><span className="nav-action-label">Porównaj</span>{compareCount > 0 && <span className="nav-count">{compareCount}</span>}
          </Link>
          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger className="icon-btn menu-trigger" aria-label="Otwórz menu"><Menu size={23} /></Dialog.Trigger>
            <DialogPanel title="Menu" description="Nawigacja po portalu ESTATIQ" variant="sheet">
              <nav className="mobile-nav" aria-label="Menu główne">
                {[...links, ["Kontakt", "/kontakt"]].map(([label, href]) => (
                  <Dialog.Close asChild key={href}><Link href={href} aria-current={active(href) ? "page" : undefined}>{label}<ArrowRight size={17} /></Link></Dialog.Close>
                ))}
              </nav>
            </DialogPanel>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
