"use client";

import { Check, Heart, Scale, Share2 } from "lucide-react";
import { useState } from "react";
import { comparisonLimit, useComparison, useFavorites } from "@/src/store/saved";

export function FavoriteButton({ id, compact = false }: { id: number; compact?: boolean }) {
  const saved = useFavorites((state) => state.ids.includes(id));
  const toggle = useFavorites((state) => state.toggle);
  const label = saved ? "Usuń z ulubionych" : "Dodaj do ulubionych";
  return (
    <button type="button" className={compact ? "icon-btn card-favorite" : "btn btn-outline"} aria-label={label} aria-pressed={saved} title={label} onClick={() => toggle(id)}>
      <Heart size={compact ? 19 : 18} fill={saved ? "currentColor" : "none"} />
      {!compact && <span>{saved ? "W ulubionych" : "Do ulubionych"}</span>}
    </button>
  );
}

export function CompareButton({ id, compact = false }: { id: number; compact?: boolean }) {
  const selected = useComparison((state) => state.ids.includes(id));
  const full = useComparison((state) => state.ids.length >= comparisonLimit);
  const toggle = useComparison((state) => state.toggle);
  const [notice, setNotice] = useState(false);
  const label = selected ? "Usuń z porównania" : "Dodaj do porównania";
  return (
    <span className="compare-action">
      <button type="button" className={compact ? "icon-btn card-compare" : "btn btn-outline"} aria-label={label} aria-pressed={selected} title={label} onClick={() => {
        if (full && !selected) {
          setNotice(true);
          return;
        }
        setNotice(false);
        toggle(id);
      }}>
        <Scale size={18} />
        {!compact && <span>{selected ? "W porównaniu" : "Do porównania"}</span>}
      </button>
      {notice && full && !selected && <span className="compare-notice" role="status">Możesz porównać maksymalnie trzy oferty.</span>}
    </span>
  );
}

export function ShareButton() {
  const [message, setMessage] = useState("");
  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setMessage("Skopiowano link");
    } catch {
      setMessage("Skopiuj adres z paska przeglądarki.");
    }
  }
  return <span className="share-action"><button type="button" onClick={share} className="btn btn-outline">{message === "Skopiowano link" ? <Check size={17} /> : <Share2 size={17} />} Udostępnij</button><span className="share-notice" role="status">{message}</span></span>;
}
