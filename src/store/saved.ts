"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type SavedState = {
  ids: number[];
  toggle: (id: number) => void;
  clear: () => void;
};

function createSavedStore(storageKey: string, limit = Infinity) {
  return create<SavedState>()(persist((set) => ({
    ids: [],
    toggle: (id) => set(({ ids }) => {
      if (ids.includes(id)) return { ids: ids.filter((saved) => saved !== id) };
      return ids.length >= limit ? { ids } : { ids: [...ids, id] };
    }),
    clear: () => set({ ids: [] }),
  }), { name: storageKey, partialize: ({ ids }) => ({ ids }), skipHydration: true }));
}

export const comparisonLimit = 3;
export const useFavorites = createSavedStore("estatiq-favorites");
export const useComparison = createSavedStore("estatiq-comparison", comparisonLimit);
