"use client";

import { useRouter } from "next/navigation";
import { sortOptions, withQuery } from "@/src/lib/property-filters";
import { SelectField } from "@/src/components/ui/select";

export function SortSelect({ values, path }: { values: Record<string, string>; path: string }) {
  const router = useRouter();
  const selected = sortOptions.some(([key]) => key === values.sort) ? values.sort : "najnowsze";

  return <div className="sort-field"><label htmlFor="sort-results">Sortuj</label><SelectField id="sort-results" value={selected} options={sortOptions} onChange={(sort) => router.push(withQuery(path, { ...values, sort: sort === "najnowsze" ? undefined : sort, page: undefined }))} /></div>;
}
