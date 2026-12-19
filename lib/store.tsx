"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { Collection, getProduct } from "@/lib/products";

// The shopping bag and the collection panel, shared by every section.

export interface BagLine {
  id: string;
  qty: number;
}

export type CatalogueFilter = Collection | "all";

interface StoreValue {
  bag: BagLine[];
  ready: boolean; // false until the saved bag has been read
  clear: () => void;
  count: number;
  subtotal: number;
  add: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  bagOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  catalogue: { open: boolean; filter: CatalogueFilter };
  openCatalogue: (filter?: CatalogueFilter) => void;
  closeCatalogue: () => void;
}

const StoreContext = createContext<StoreValue | null>(null);

const BAG_KEY = "aarohi-bag";
const MAX_QTY = 5;

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const { lenis } = useSmoothScroll();
  const [bag, setBag] = useState<BagLine[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [catalogue, setCatalogue] = useState<{ open: boolean; filter: CatalogueFilter }>({
    open: false,
    filter: "all",
  });

  // Restore the bag after hydration (server render always starts empty)
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(BAG_KEY) || "[]") as BagLine[];
      setBag(saved.filter((line) => getProduct(line.id) && line.qty > 0));
    } catch {
      // Corrupt or blocked storage: start with an empty bag
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(BAG_KEY, JSON.stringify(bag));
    } catch {
      // Private mode: the bag lasts for this visit only
    }
  }, [bag, loaded]);

  // Freeze the page behind an open panel
  const anyOpen = bagOpen || catalogue.open;
  useEffect(() => {
    if (anyOpen) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
  }, [anyOpen, lenis]);

  useEffect(() => {
    if (!anyOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setBagOpen(false);
        setCatalogue((c) => ({ ...c, open: false }));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [anyOpen]);

  const add = useCallback((id: string) => {
    setBag((prev) => {
      const line = prev.find((l) => l.id === id);
      if (line) return prev.map((l) => (l.id === id ? { ...l, qty: Math.min(MAX_QTY, l.qty + 1) } : l));
      return [...prev, { id, qty: 1 }];
    });
    setCatalogue((c) => ({ ...c, open: false }));
    setBagOpen(true);
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setBag((prev) =>
      qty <= 0
        ? prev.filter((l) => l.id !== id)
        : prev.map((l) => (l.id === id ? { ...l, qty: Math.min(MAX_QTY, qty) } : l))
    );
  }, []);

  const remove = useCallback((id: string) => setBag((prev) => prev.filter((l) => l.id !== id)), []);

  const clear = useCallback(() => setBag([]), []);

  const value = useMemo<StoreValue>(() => {
    const count = bag.reduce((n, l) => n + l.qty, 0);
    const subtotal = bag.reduce((sum, l) => sum + (getProduct(l.id)?.price ?? 0) * l.qty, 0);
    return {
      bag,
      ready: loaded,
      clear,
      count,
      subtotal,
      add,
      setQty,
      remove,
      bagOpen,
      openBag: () => {
        setCatalogue((c) => ({ ...c, open: false }));
        setBagOpen(true);
      },
      closeBag: () => setBagOpen(false),
      catalogue,
      openCatalogue: (filter: CatalogueFilter = "all") => {
        setBagOpen(false);
        setCatalogue({ open: true, filter });
      },
      closeCatalogue: () => setCatalogue((c) => ({ ...c, open: false })),
    };
  }, [bag, loaded, clear, add, setQty, remove, bagOpen, catalogue]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
