"use client";

import Lenis from "lenis";
import Link from "next/link";
import { ArrowRight, Scale, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { comparisonLimit, useComparison, useFavorites } from "@/src/store/saved";

export function ClientServices() {
  const pathname = usePathname();
  const compareCount = useComparison((state) => state.ids.length);
  const clear = useComparison((state) => state.clear);

  useEffect(() => {
    void useFavorites.persist?.rehydrate();
    void useComparison.persist?.rehydrate();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | undefined;
    function updateMotion() {
      lenis?.destroy();
      lenis = reducedMotion.matches ? undefined : new Lenis({
        autoRaf: true,
        lerp: 0.095,
        anchors: { offset: -105 },
        stopInertiaOnNavigate: true,
      });
    }
    updateMotion();
    reducedMotion.addEventListener("change", updateMotion);
    return () => {
      reducedMotion.removeEventListener("change", updateMotion);
      lenis?.destroy();
    };
  }, []);

  if (compareCount === 0 || pathname === "/porownaj") return null;
  return (
    <aside className="compare-bar" aria-label="Wybrane do porównania">
      <span className="compare-bar-count"><Scale size={18} /><b>{compareCount}/{comparisonLimit}</b><span> w porównaniu</span></span>
      <Link href="/porownaj" className="btn btn-white">Porównaj <ArrowRight size={16} /></Link>
      <button className="icon-btn compare-dismiss" type="button" aria-label="Wyczyść porównanie" onClick={clear}><X size={18} /></button>
    </aside>
  );
}
