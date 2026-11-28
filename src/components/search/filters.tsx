"use client";

import { useId, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, SlidersHorizontal, X } from "lucide-react";
import * as Slider from "@radix-ui/react-slider";
import { SelectField } from "@/src/components/ui/select";
import { Dialog, DialogPanel } from "@/src/components/ui/dialog";
import { amenityFilters, filterKeys, getType, rangeFilters, withQuery } from "@/src/lib/property-filters";
import { amenities, cities } from "@/src/types/property";
import { typeOptions } from "./hero-search";

type FilterProps = { values: Record<string, string>; path: string };

const marketOptions = [["all", "Dowolny"], ["pierwotny", "Pierwotny"], ["wtorny", "Wtórny"]] as const;
const conditionOptions = [["all", "Dowolny"], ["remont", "Do remontu"], ["dobry", "Dobry"], ["bardzo-dobry", "Bardzo dobry"], ["deweloperski", "Deweloperski"]] as const;

function FilterForm({ values, path, onClose }: FilterProps & { onClose?: () => void }) {
  const router = useRouter();
  const id = useId();
  const [draft, setDraft] = useState(values);
  const type = getType(draft.typ);
  const plot = type === "plot";
  const set = (key: string, value: string) => setDraft((current) => ({ ...current, [key]: value }));

  function updateType(value: string) {
    const next = getType(value);
    setDraft((current) => {
      const updated: Record<string, string> = { ...current, typ: value };
      if (next === "plot") {
        for (const key of ["pokoje", "rynek", "stan", "rokMin", "rokMax", ...amenityFilters]) delete updated[key];
      }
      if (next === "plot" || next === "house") {
        delete updated.pietroMin;
        delete updated.pietroMax;
      }
      return updated;
    });
  }

  function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push(withQuery(path, { ...draft, page: undefined }));
    onClose?.();
  }

  const ranges = rangeFilters.filter(({ key }) => (key !== "pietro" || !plot && type !== "house") && (key !== "rok" || !plot));
  const select = (key: string, label: string, options: readonly (readonly [string, string])[], onChange = (next: string) => set(key, next)) =>
    <div className="filter-field"><label htmlFor={id + key}>{label}</label><SelectField id={id + key} value={draft[key] ?? ""} options={options} onChange={onChange} /></div>;

  return (
    <form className="filter-form" onSubmit={apply}>
      <fieldset className="filter-field">
        <legend>Transakcja</legend>
        <div className="filter-segment">
          {[["", "Wszystkie"], ["kupno", "Kupno"], ["wynajem", "Wynajem"]].map(([value, name]) => (
            <button type="button" aria-pressed={(draft.transakcja ?? "") === value} onClick={() => set("transakcja", value)} key={name}>{name}</button>
          ))}
        </div>
      </fieldset>
      <div className="filter-field">
        <label htmlFor={id + "city"}>Lokalizacja</label>
        <div className="filter-location"><Search size={16} /><input id={id + "city"} placeholder="Miasto lub dzielnica" list={id + "cities"} value={draft.miasto ?? ""} onChange={(event) => set("miasto", event.target.value)} maxLength={100} /></div>
        <datalist id={id + "cities"}>{cities.map(({ name }) => <option value={name} key={name} />)}</datalist>
      </div>
      {select("typ", "Typ nieruchomości", typeOptions, updateType)}
      {ranges.map(({ key, label }) => (
        <fieldset className="filter-field" key={key}>
          <legend>{label}</legend>
          <div className="filter-range">
            <input aria-label={label + " od"} placeholder="Od" type="number" step={key === "powierzchnia" ? "any" : 1} min={key === "pietro" ? undefined : 0} value={draft[key + "Min"] ?? ""} onChange={(event) => set(key + "Min", event.target.value)} />
            <span>–</span>
            <input aria-label={label + " do"} placeholder="Do" type="number" step={key === "powierzchnia" ? "any" : 1} min={key === "pietro" ? undefined : 0} value={draft[key + "Max"] ?? ""} onChange={(event) => set(key + "Max", event.target.value)} />
          </div>
          {key === "pietro" && (
            <Slider.Root min={-2} max={20} minStepsBetweenThumbs={0}
              value={[floorValue(draft.pietroMin, -2), floorValue(draft.pietroMax, 20)].sort((a, b) => a - b)}
              onValueChange={([min, max]) => setDraft((current) => ({ ...current, pietroMin: String(min), pietroMax: String(max) }))}
              className="floor-slider">
              <Slider.Track className="floor-track"><Slider.Range className="floor-range" /></Slider.Track>
              <Slider.Thumb className="floor-thumb" aria-label="Najniższe piętro" />
              <Slider.Thumb className="floor-thumb" aria-label="Najwyższe piętro" />
            </Slider.Root>
          )}
        </fieldset>
      ))}
      {!plot && <>
        <fieldset className="filter-field"><legend>Liczba pokoi</legend><div className="room-filter">
          {["1", "2", "3", "4", "5"].map((item) => <button key={item} type="button" aria-pressed={draft.pokoje === item} onClick={() => set("pokoje", draft.pokoje === item ? "" : item)}>{item === "5" ? "5+" : item}</button>)}
        </div></fieldset>
        {select("rynek", "Rynek", marketOptions)}
        {select("stan", "Stan", conditionOptions)}
        <fieldset className="filter-field amenities-filter">
          <legend>Udogodnienia</legend>
          {amenityFilters.map((key, index) => <label key={key}><input type="checkbox" checked={draft[key] === "1"} onChange={(event) => set(key, event.target.checked ? "1" : "")} />{amenities[index]}</label>)}
        </fieldset>
      </>}
      <button type="submit" className="btn btn-primary filter-submit">Pokaż oferty <Search size={17} /></button>
      {filterKeys.some((key) => draft[key]) && <Link href={path} className="clear-filters" onClick={() => { setDraft({}); onClose?.(); }}><X size={15} /> Wyczyść filtry</Link>}
    </form>
  );
}

function floorValue(value: string | undefined, fallback: number) {
  const parsed = Number(value);
  return value && Number.isFinite(parsed) ? Math.min(20, Math.max(-2, parsed)) : fallback;
}

export function DesktopFilters(props: FilterProps) {
  return (
    <aside className="filters-sidebar" aria-labelledby="desktop-filter-title" data-lenis-prevent>
      <h2 id="desktop-filter-title"><SlidersHorizontal size={19} /> Filtry</h2>
      <FilterForm key={JSON.stringify(props.values)} {...props} />
    </aside>
  );
}

export function FilterSheet(props: FilterProps) {
  const [open, setOpen] = useState(false);
  const count = filterKeys.filter((key) => props.values[key]).length;
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="btn btn-outline filter-sheet-trigger"><SlidersHorizontal size={18} /> Filtry {count > 0 && <span className="filter-count">{count}</span>}</Dialog.Trigger>
      <DialogPanel title="Filtry" description="Dopasuj wyniki do tego, czego szukasz." variant="sheet">
        <FilterForm key={JSON.stringify(props.values)} {...props} onClose={() => setOpen(false)} />
      </DialogPanel>
    </Dialog.Root>
  );
}
