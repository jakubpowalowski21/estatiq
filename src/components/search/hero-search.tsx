"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import * as Tabs from "@radix-ui/react-tabs";
import { Building2, MapPin, Search } from "lucide-react";
import { SelectField } from "@/src/components/ui/select";
import { withQuery } from "@/src/lib/property-filters";
import { cities, propertyTypes } from "@/src/types/property";

export const typeOptions = [["all", "Wszystkie typy"], ...Object.values(propertyTypes).map(({ value, label }) => [value, label])] as [string, string][];

export function HeroSearch() {
  const router = useRouter();
  const [transaction, setTransaction] = useState("kupno");
  const [type, setType] = useState("");

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    router.push(withQuery("/nieruchomosci", { transakcja: transaction, miasto: String(form.get("miasto") ?? ""), typ: type }));
  }

  return (
    <form className="hero-search" onSubmit={search} action="/nieruchomosci">
      <Tabs.Root value={transaction} onValueChange={setTransaction} className="search-tabs">
        <Tabs.List aria-label="Rodzaj transakcji">
          <Tabs.Trigger value="kupno">Kupno</Tabs.Trigger><Tabs.Trigger value="wynajem">Wynajem</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="kupno" hidden />
        <Tabs.Content value="wynajem" hidden />
      </Tabs.Root>
      <input type="hidden" name="transakcja" value={transaction} />
      <div className="hero-search-fields">
        <div className="hero-field">
          <MapPin size={22} />
          <div><label htmlFor="hero-location">Lokalizacja</label><input id="hero-location" name="miasto" placeholder="Miasto lub dzielnica" list="hero-cities" autoComplete="off" maxLength={100} /></div>
          <datalist id="hero-cities">{cities.map(({ name }) => <option key={name} value={name} />)}</datalist>
        </div>
        <div className="hero-field">
          <Building2 size={22} />
          <div><label htmlFor="hero-type">Typ nieruchomości</label><SelectField id="hero-type" name="typ" value={type} onChange={setType} options={typeOptions} /></div>
        </div>
        <button type="submit" className="btn btn-primary"><Search size={19} /> Szukaj nieruchomości</button>
      </div>
    </form>
  );
}
