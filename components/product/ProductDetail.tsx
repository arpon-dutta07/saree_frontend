"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { COLLECTION_LABELS, Product, formatPrice } from "@/lib/products";
import { mailto } from "@/lib/site";

const DETAILS = [
  { label: "Length", value: "5.5 m saree with a 0.8 m unstitched blouse piece" },
  { label: "Delivery", value: "Free and insured across India. Leaves the atelier in 2 to 4 working days." },
  { label: "Returns", value: "Unworn, with tags and box, within 7 days of delivery." },
  { label: "Care", value: "Dry clean only. Store folded in soft muslin." },
];

export default function ProductDetail({ product: p }: { product: Product }) {
  const { add, bag } = useStore();
  const inBag = bag.some((l) => l.id === p.id);

  // Look closer: the photo zooms in where the mouse is, or where you tap
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 30%");
  const place = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <div className="max-w-[1180px] mx-auto px-5 sm:px-8 grid md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-8 md:gap-14 lg:gap-20">
      {/* Photo */}
      <div>
        <div
          className="relative aspect-[1122/1402] rounded-sm overflow-hidden bg-[#E5DACB] cursor-zoom-in select-none"
          style={{ cursor: zoom ? "zoom-out" : undefined }}
          onPointerEnter={(e) => {
            if (e.pointerType !== "mouse") return;
            place(e);
            setZoom(true);
          }}
          onPointerMove={(e) => {
            if (e.pointerType === "mouse" || zoom) place(e);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") setZoom(false);
          }}
          onPointerUp={(e) => {
            if (e.pointerType === "mouse") return;
            place(e);
            setZoom((z) => !z);
          }}
        >
          <div
            className={`absolute inset-0 transition-transform duration-300 ease-out ${zoom ? "scale-[2.2]" : "scale-100"}`}
            style={{ transformOrigin: origin }}
          >
            <Image
              src={p.image}
              alt={`${p.name} saree, ${p.subtitle}`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1100px"
              className="object-cover object-top"
            />
          </div>
        </div>
        <p className="mt-3 text-center font-sans text-[10px] tracking-[0.24em] uppercase text-[#8C6D58]">
          <span className="hidden [@media(hover:hover)]:inline">Move over the photo to see the weave</span>
          <span className="[@media(hover:hover)]:hidden">Tap the photo to see the weave</span>
        </p>
      </div>

      {/* Details */}
      <div className="md:pt-6">
        <nav aria-label="Breadcrumb" className="font-sans text-[10px] tracking-[0.24em] uppercase text-[#8C6D58]">
          <Link href="/" className="hover:text-[#4A0E17]">
            Home
          </Link>
          <span className="mx-2 opacity-50">/</span>
          <a href={`/#${p.collection === "atelier" ? "corridor" : p.collection}`} className="hover:text-[#4A0E17]">
            {COLLECTION_LABELS[p.collection]}
          </a>
        </nav>

        <span className="mt-6 block font-sans text-[10.5px] font-semibold tracking-[0.3em] uppercase text-[#A67C2E]">
          ◈ {p.category}
        </span>
        <h1 className="mt-2 font-serif text-[44px] sm:text-[56px] leading-[1.02] font-medium">{p.name}</h1>
        <p className="mt-1 font-serif italic text-xl text-[#7A6458]">{p.subtitle}</p>

        <div className="mt-6 flex items-baseline gap-3">
          <span className="font-serif text-[32px] font-semibold">{formatPrice(p.price)}</span>
          <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#8C6D58]">Incl. taxes</span>
        </div>

        <p className="mt-6 font-sans text-[15px] leading-relaxed text-[#3A2A2A] max-w-[46ch]">{p.story}</p>
        <p className="mt-4 font-sans text-[12px] tracking-[0.08em] text-[#7A6458]">{p.craft}</p>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => add(p.id)}
            className="flex-1 px-7 py-4 rounded-full bg-[#4A0E17] text-[#FAF6F0] font-sans text-[11px] font-semibold tracking-[0.24em] uppercase hover:bg-[#2A080C] transition-colors cursor-pointer"
          >
            {inBag ? "Add another" : "Add to bag"}
          </button>
          <a
            href={mailto(`About ${p.name} (${p.category})`, `Hello Aarohi,\n\nI have a question about ${p.name}:\n\n`)}
            className="flex-1 text-center px-7 py-4 rounded-full border border-[#4A0E17]/30 text-[#4A0E17] font-sans text-[11px] font-semibold tracking-[0.24em] uppercase hover:bg-[#4A0E17] hover:text-[#FAF6F0] transition-colors"
          >
            Ask a question
          </a>
        </div>

        <dl className="mt-10 border-t border-[#E5DACB] divide-y divide-[#E5DACB]">
          {DETAILS.map((d) => (
            <div key={d.label} className="py-3.5 grid grid-cols-[96px_1fr] gap-4">
              <dt className="font-sans text-[10px] font-semibold tracking-[0.24em] uppercase text-[#8C6D58] pt-0.5">
                {d.label}
              </dt>
              <dd className="font-sans text-[13.5px] leading-relaxed text-[#3A2A2A]">{d.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
