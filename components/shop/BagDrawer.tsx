"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store";
import { formatPrice, getProduct } from "@/lib/products";
import { mailto } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function BagDrawer() {
  const { bag, count, subtotal, setQty, remove, bagOpen, closeBag, openCatalogue } = useStore();

  // Concept store: the order goes to the concierge by email, who confirms
  // availability and replies with a payment link.
  const orderLink = () => {
    const lines = bag.map((l) => {
      const p = getProduct(l.id)!;
      return `${l.qty} x ${p.name} (${p.category}): ${formatPrice(p.price * l.qty)}`;
    });
    const body = [
      "Hello Aarohi,",
      "",
      "I would like to order:",
      ...lines,
      "",
      `Total: ${formatPrice(subtotal)} (taxes included)`,
      "",
      "Name:",
      "Phone:",
      "Delivery address and PIN code:",
    ].join("\n");
    return mailto("Order request", body);
  };

  return (
    <AnimatePresence>
      {bagOpen && (
        <div className="fixed inset-0 z-[120]" role="dialog" aria-modal="true" aria-label="Shopping bag">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeBag}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: EASE }}
            className="absolute right-0 top-0 h-full w-full max-w-[420px] bg-[#FAF6F0] text-[#1E0409] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#E5DACB]">
              <div>
                <span className="block font-sans text-[10px] font-semibold tracking-[0.32em] uppercase text-[#8C6D58]">
                  Your Bag
                </span>
                <span className="font-serif text-2xl">
                  {count} {count === 1 ? "drape" : "drapes"}
                </span>
              </div>
              <button
                type="button"
                onClick={closeBag}
                aria-label="Close bag"
                className="w-10 h-10 rounded-full border border-[#1E0409]/15 flex items-center justify-center hover:bg-[#1E0409] hover:text-[#FAF6F0] transition-colors cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {bag.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center px-8 gap-4">
                <p className="font-serif text-2xl">Your bag is empty</p>
                <p className="font-sans text-sm text-[#7A6458] max-w-[260px]">
                  Every drape is handwoven and made in small numbers.
                </p>
                <button
                  type="button"
                  onClick={() => openCatalogue("all")}
                  className="mt-2 px-7 py-3 rounded-full bg-[#4A0E17] text-[#FAF6F0] font-sans text-[11px] font-semibold tracking-[0.24em] uppercase hover:bg-[#2A080C] transition-colors cursor-pointer"
                >
                  Explore the collection
                </button>
              </div>
            ) : (
              <>
                {/* Lines */}
                <ul data-lenis-prevent className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#E5DACB]">
                  {bag.map((line) => {
                    const p = getProduct(line.id);
                    if (!p) return null;
                    return (
                      <li key={line.id} className="flex gap-4 py-4">
                        <div className="relative w-20 h-[120px] shrink-0 rounded-sm overflow-hidden bg-[#E5DACB]">
                          <Image src={p.image} alt={p.name} fill sizes="80px" className="object-cover object-top" />
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col">
                          <span className="font-sans text-[9.5px] font-semibold tracking-[0.24em] uppercase text-[#8C6D58]">
                            {p.category}
                          </span>
                          <span className="font-serif text-lg leading-tight">{p.name}</span>
                          <span className="font-sans text-[11px] text-[#7A6458] leading-snug mt-0.5">{p.craft}</span>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center border border-[#1E0409]/15 rounded-full">
                              <button
                                type="button"
                                onClick={() => setQty(p.id, line.qty - 1)}
                                aria-label={`One less ${p.name}`}
                                className="w-8 h-8 flex items-center justify-center hover:text-[#8B1E3F] cursor-pointer"
                              >
                                −
                              </button>
                              <span className="w-6 text-center font-sans text-sm" aria-live="polite">
                                {line.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => setQty(p.id, line.qty + 1)}
                                aria-label={`One more ${p.name}`}
                                className="w-8 h-8 flex items-center justify-center hover:text-[#8B1E3F] cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                            <span className="font-serif text-lg font-semibold">{formatPrice(p.price * line.qty)}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => remove(p.id)}
                            className="self-start mt-1.5 font-sans text-[10px] tracking-[0.2em] uppercase text-[#8C6D58] hover:text-[#8B1E3F] underline-offset-4 hover:underline cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                {/* Footer */}
                <div className="border-t border-[#E5DACB] px-6 py-5 space-y-4 bg-[#F4EDE2]">
                  <div className="flex items-baseline justify-between">
                    <span className="font-sans text-[11px] font-semibold tracking-[0.24em] uppercase text-[#8C6D58]">
                      Subtotal
                    </span>
                    <span className="font-serif text-2xl font-semibold">{formatPrice(subtotal)}</span>
                  </div>
                  <p className="font-sans text-[12px] text-[#7A6458] leading-relaxed">
                    Taxes included. Free insured shipping across India. Our concierge confirms each handwoven
                    piece and replies with a secure payment link.
                  </p>
                  <a
                    href={orderLink()}
                    className="block w-full text-center px-6 py-3.5 rounded-full bg-[#4A0E17] text-[#FAF6F0] font-sans text-[11px] font-semibold tracking-[0.24em] uppercase hover:bg-[#2A080C] transition-colors"
                  >
                    Request this order
                  </a>
                  <button
                    type="button"
                    onClick={() => openCatalogue("all")}
                    className="block w-full text-center font-sans text-[10.5px] font-semibold tracking-[0.22em] uppercase text-[#4A0E17] hover:text-[#8B1E3F] cursor-pointer"
                  >
                    Keep browsing
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
