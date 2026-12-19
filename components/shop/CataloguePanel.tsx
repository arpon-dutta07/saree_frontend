"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CatalogueFilter, useStore } from "@/lib/store";
import { COLLECTION_LABELS, PRODUCTS, formatPrice } from "@/lib/products";

const EASE = [0.22, 1, 0.36, 1] as const;

const FILTERS: { value: CatalogueFilter; label: string }[] = [
  { value: "all", label: "All Sarees" },
  { value: "new-arrivals", label: COLLECTION_LABELS["new-arrivals"] },
  { value: "heritage", label: COLLECTION_LABELS.heritage },
  { value: "atelier", label: COLLECTION_LABELS.atelier },
];

// Search + browse every saree. Opened by the navbar search icon and the
// "Explore" buttons in the sections.
export default function CataloguePanel() {
  const { catalogue, closeCatalogue, add, bag } = useStore();
  const [filter, setFilter] = useState<CatalogueFilter>("all");
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Each opening starts from the filter the caller asked for
  useEffect(() => {
    if (catalogue.open) {
      setFilter(catalogue.filter);
      setQuery("");
      // Wait for the panel to mount before focusing
      const t = setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 350);
      return () => clearTimeout(t);
    }
  }, [catalogue.open, catalogue.filter]);

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return PRODUCTS.filter((p) => {
      if (filter !== "all" && p.collection !== filter) return false;
      const haystack = [p.name, p.subtitle, p.category, p.craft, p.shade, COLLECTION_LABELS[p.collection]]
        .join(" ")
        .toLowerCase();
      return words.every((w) => haystack.includes(w));
    });
  }, [filter, query]);

  const inBag = (id: string) => bag.some((l) => l.id === id);

  return (
    <AnimatePresence>
      {catalogue.open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="fixed inset-0 z-[110] bg-[#140306]/95 backdrop-blur-md text-[#FAF6F0] flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Search the collection"
        >
          {/* Search bar */}
          <div className="border-b border-[#FAF6F0]/10">
            <div className="max-w-[1280px] mx-auto px-5 sm:px-10 pt-6 pb-5 flex items-center gap-4">
              <svg className="w-5 h-5 shrink-0 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.75">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
              </svg>
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by colour, weave or craft"
                aria-label="Search sarees"
                className="flex-1 min-w-0 bg-transparent [&::-webkit-search-cancel-button]:appearance-none font-serif text-[clamp(20px,2.4vw,32px)] placeholder-[#FAF6F0]/35 focus:outline-none"
              />
              <button
                type="button"
                onClick={closeCatalogue}
                aria-label="Close search"
                className="w-10 h-10 shrink-0 rounded-full border border-[#FAF6F0]/25 flex items-center justify-center hover:bg-[#FAF6F0] hover:text-[#140306] transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Filters */}
            <div className="max-w-[1280px] mx-auto px-5 sm:px-10 pb-4 flex items-center gap-2 overflow-x-auto scrollbar-none">
              {FILTERS.map((f) => (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => setFilter(f.value)}
                  aria-pressed={filter === f.value}
                  className={`shrink-0 px-4 py-2 rounded-full font-sans text-[10.5px] font-semibold tracking-[0.2em] uppercase border transition-colors cursor-pointer ${
                    filter === f.value
                      ? "bg-[#FAF6F0] text-[#140306] border-[#FAF6F0]"
                      : "border-[#FAF6F0]/20 text-[#FAF6F0]/75 hover:border-[#FAF6F0]/60 hover:text-[#FAF6F0]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
              <span className="ml-auto pl-4 shrink-0 font-sans text-[11px] tracking-[0.16em] text-[#FAF6F0]/50">
                {results.length} {results.length === 1 ? "saree" : "sarees"}
              </span>
            </div>
          </div>

          {/* Results */}
          <div data-lenis-prevent className="flex-1 overflow-y-auto">
            <div className="max-w-[1280px] mx-auto px-5 sm:px-10 py-8">
              {results.length === 0 ? (
                <p className="py-20 text-center font-serif text-2xl text-[#FAF6F0]/70">
                  No sarees match &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10">
                  {results.map((p, i) => (
                    <motion.li
                      key={p.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: Math.min(i, 8) * 0.04, ease: EASE }}
                      className="flex flex-col"
                    >
                      <Link
                        href={`/sarees/${p.id}`}
                        onClick={closeCatalogue}
                        className="group relative block aspect-[2/3] rounded-sm overflow-hidden bg-[#2A080C] border border-[#FAF6F0]/10"
                      >
                        <Image
                          src={p.image}
                          alt={`${p.name} saree, ${p.subtitle}`}
                          fill
                          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 300px"
                          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <span className="absolute top-2 left-2 px-2 py-1 rounded-full bg-[#140306]/70 backdrop-blur-sm font-sans text-[9px] font-semibold tracking-[0.2em] uppercase">
                          {COLLECTION_LABELS[p.collection]}
                        </span>
                      </Link>
                      <span className="mt-3 font-sans text-[9.5px] font-semibold tracking-[0.24em] uppercase text-[#D4AF37]">
                        {p.category}
                      </span>
                      <Link
                        href={`/sarees/${p.id}`}
                        onClick={closeCatalogue}
                        className="font-serif text-xl leading-tight hover:text-[#F5E8BE] transition-colors"
                      >
                        {p.name}
                      </Link>
                      <span className="font-sans text-[11.5px] text-[#FAF6F0]/60 leading-snug mt-0.5">{p.craft}</span>
                      <div className="mt-2 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <span className="font-serif text-lg font-semibold text-[#F5E8BE]">{formatPrice(p.price)}</span>
                        <button
                          type="button"
                          onClick={() => add(p.id)}
                          className="whitespace-nowrap px-3.5 py-1.5 rounded-full border border-[#D4AF37]/60 font-sans text-[9.5px] font-semibold tracking-[0.18em] uppercase hover:bg-[#D4AF37] hover:text-[#140306] transition-colors cursor-pointer"
                        >
                          {inBag(p.id) ? "Add another" : "Add to bag"}
                        </button>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
