"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { EditorialTitleReveal } from "@/components/motion/ScrollReveal";
import { useMouseParallax } from "@/hooks/useMouseParallax";
import { Collection, formatPrice, productsIn } from "@/lib/products";
import { useStore } from "@/lib/store";

// One layout, two looks: the cream "New Arrivals" (text on the left) and the
// maroon "Heritage" (text on the right). Products come from lib/products.ts.

type Theme = "light" | "dark";

interface CollectionSectionProps {
  id: string;
  collection: Collection;
  theme: Theme;
  eyebrow: string;
  title: [string, string];
  body: string;
  ctaLabel: string;
  background: { src: string; alt: string };
  corner: { src: string; alt: string };
  ribbon: { src: string; alt: string };
}

const STYLES: Record<Theme, Record<string, string>> = {
  light: {
    section: "bg-[#FBF7F0] text-[#341118]",
    bgTint: "bg-[#FBF7F0]/30",
    corner: "left-0 w-[13vw] max-w-[190px]",
    cornerFit: "object-left-bottom",
    ribbon: "-top-1.5 right-0 lg:-right-[1.5vw] mix-blend-multiply",
    eyebrowMark: "text-[#A47148]",
    eyebrow: "text-[#8D6E63]",
    title1: "text-[#2A0C14]",
    title2: "text-[#8B1E3F]",
    rule: "from-[#A47148]/60 via-[#A47148]/30",
    ruleDot: "bg-[#A47148]/80",
    body: "text-[#5A3A40]/90",
    cta: "bg-[#4A101D] text-[#FAF6F0] hover:bg-[#340912] shadow-[0_6px_20px_rgba(74,16,29,0.25)]",
    chip: "bg-[#FAF6F0] border-[#A47148]/20",
    chipLineOn: "w-6 bg-[#A47148]",
    chipLineOff: "w-0 group-hover:w-3.5 bg-[#A47148]/60",
    chipTextOn: "text-[#2A0C14] font-bold",
    chipTextOff: "text-[#7A5860] font-medium hover:text-[#2A0C14]",
    card: "shadow-[0_6px_25px_rgba(42,12,20,0.08)] group-hover:shadow-[0_16px_40px_rgba(42,12,20,0.22)] bg-[#2A0C14]",
    cardVeil: "from-[#2A0C14]/95 via-[#2A0C14]/70 to-[#2A0C14]/40",
    name: "text-[#2A0C14]",
    price: "text-[#7A5860]",
    tickOn: "w-8 bg-[#A47148]",
    tickOff: "w-4 bg-[#A47148]/30 group-hover:w-6 group-hover:bg-[#A47148]",
    controls: "lg:justify-end",
    swipe: "text-[#8D6E63]",
    arrow: "border-[#4A101D]/25 text-[#4A101D] hover:bg-[#4A101D] hover:text-[#FAF6F0]",
    counter: "text-[#4A101D]",
  },
  dark: {
    section: "bg-[#1E0409] text-[#FAF6F0] border-t border-[#FAF6F0]/15",
    bgTint: "bg-[#1E0409]/35",
    corner: "right-0 w-[14vw] max-w-[200px]",
    cornerFit: "object-right-bottom",
    ribbon: "-top-2 right-0 lg:-left-[4.2vw] lg:right-auto mix-blend-screen",
    eyebrowMark: "text-[#FAF6F0]",
    eyebrow: "text-[#FAF6F0]/90",
    title1: "text-[#FAF6F0]",
    title2: "text-[#F3E5AB]",
    rule: "from-[#FAF6F0]/60 via-[#FAF6F0]/30",
    ruleDot: "bg-[#FAF6F0]",
    body: "text-[#FAF6F0]/80",
    cta: "bg-[#FAF6F0] text-[#1E0409] hover:bg-white shadow-[0_6px_25px_rgba(0,0,0,0.4)]",
    chip: "bg-[#140306]/80 border-[#FAF6F0]/20",
    chipLineOn: "w-6 bg-[#FAF6F0]",
    chipLineOff: "w-0 group-hover:w-3.5 bg-[#FAF6F0]/50",
    chipTextOn: "text-[#FAF6F0] font-bold",
    chipTextOff: "text-[#FAF6F0]/70 font-medium hover:text-[#FAF6F0]",
    card: "shadow-[0_8px_30px_rgba(0,0,0,0.35)] border border-[#FAF6F0]/20 group-hover:border-[#FAF6F0]/50 group-hover:shadow-[0_16px_40px_rgba(0,0,0,0.6)] bg-[#140306]",
    cardVeil: "from-[#140306]/95 via-[#1E0409]/75 to-[#140306]/45",
    name: "text-[#FAF6F0]",
    price: "text-[#F3E5AB]/85",
    tickOn: "w-8 bg-[#FAF6F0]",
    tickOff: "w-4 bg-[#FAF6F0]/30 group-hover:w-6 group-hover:bg-[#FAF6F0]",
    controls: "lg:justify-start",
    swipe: "text-[#FAF6F0]/70",
    arrow: "border-[#FAF6F0]/40 text-[#FAF6F0] hover:bg-[#FAF6F0] hover:text-[#1E0409]",
    counter: "text-[#FAF6F0]",
  },
};

// Luxury Framer Motion Animation Variants matching Hero Section easing
const luxuryEase = [0.22, 1, 0.36, 1];
const framerSpringEase = [0.16, 1, 0.3, 1] as const;

const sectionContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const cornerOverlayVariants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 1.1, ease: luxuryEase } },
};

// Differential depth offsets for each card (px)
const CARD_DEPTHS = [16, 24, 18, 26];

export default function CollectionSection({
  id,
  collection,
  theme,
  eyebrow,
  title,
  body,
  ctaLabel,
  background,
  corner,
  ribbon,
}: CollectionSectionProps) {
  const s = STYLES[theme];
  const textOnRight = theme === "dark";
  const sarees = productsIn(collection).slice(0, CARD_DEPTHS.length);
  const categories = sarees.map((p) => p.category);

  const { add, openCatalogue } = useStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const activeCategory = sarees[currentIndex]?.category;
  const cardsRef = useRef<HTMLDivElement>(null);
  const isCardsInView = useInView(cardsRef, { once: true, amount: 0.15 });

  // 2.5D Mouse hover parallax — desktop pointer only
  const { containerRef: parallaxRef, mouseHandlers, useLayerX, useLayerY } = useMouseParallax();
  const bgPx = useLayerX(-8);
  const bgPy = useLayerY(-8);
  const cornerPx = useLayerX(16);
  const cornerPy = useLayerY(16);
  const editPx = useLayerX(8);
  const editPy = useLayerY(8);
  const card0x = useLayerX(CARD_DEPTHS[0]);
  const card0y = useLayerY(CARD_DEPTHS[0]);
  const card1x = useLayerX(CARD_DEPTHS[1]);
  const card1y = useLayerY(CARD_DEPTHS[1]);
  const card2x = useLayerX(CARD_DEPTHS[2]);
  const card2y = useLayerY(CARD_DEPTHS[2]);
  const card3x = useLayerX(CARD_DEPTHS[3]);
  const card3y = useLayerY(CARD_DEPTHS[3]);
  const cardParallax = [
    { x: card0x, y: card0y },
    { x: card1x, y: card1y },
    { x: card2x, y: card2y },
    { x: card3x, y: card3y },
  ];

  // Select a card; on phones the cards are a swipe row, so bring it into view
  const select = (idx: number) => {
    const next = (idx + sarees.length) % sarees.length;
    setCurrentIndex(next);
    const row = cardsRef.current;
    const card = row?.children[next] as HTMLElement | undefined;
    if (row && card && row.scrollWidth > row.clientWidth) {
      const offset = card.getBoundingClientRect().left - row.getBoundingClientRect().left;
      row.scrollTo({
        left: row.scrollLeft + offset - (row.clientWidth - card.clientWidth) / 2,
        behavior: "smooth",
      });
    }
  };

  const editorialVariants = {
    hidden: { opacity: 0, x: textOnRight ? 35 : -35 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.95, ease: luxuryEase } },
  };

  return (
    <motion.section
      id={id}
      ref={(node) => {
        (parallaxRef as React.MutableRefObject<HTMLDivElement | null>).current = node as HTMLDivElement | null;
      }}
      className={`relative w-full h-auto min-h-0 lg:aspect-[16/9] lg:max-h-screen lg:min-h-[700px] overflow-hidden select-none mx-auto py-10 lg:py-0 ${s.section}`}
      variants={sectionContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      {...mouseHandlers}
    >
      {/* 1. Textured paper background — counter-drift parallax */}
      <motion.div style={{ x: bgPx, y: bgPy }} className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <Image src={background.src} alt={background.alt} fill sizes="100vw" className="object-cover object-center" />
        <div className={`absolute inset-0 mix-blend-multiply pointer-events-none ${s.bgTint}`} />
      </motion.div>

      {/* 2. Corner botanical overlay — accent parallax */}
      <motion.div
        variants={cornerOverlayVariants}
        style={{ x: cornerPx, y: cornerPy }}
        className={`hidden md:block absolute bottom-0 aspect-square pointer-events-none z-10 ${s.corner}`}
      >
        <Image src={corner.src} alt={corner.alt} fill sizes="15vw" className={`object-contain ${s.cornerFit}`} />
      </motion.div>

      {/* 3. Main content */}
      <div className="relative w-full h-full z-20 flex flex-col justify-between px-5 sm:px-8 lg:px-[3.5%] pt-2 lg:pt-[8.5%] pb-6 lg:pb-[3.5%]">
        <div className="w-full h-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-[2.5vw] items-start">
          {/* EDITORIAL COLUMN (always first on phones) */}
          <motion.div
            variants={editorialVariants}
            style={{ x: editPx, y: editPy }}
            className={`col-span-1 lg:col-span-4 xl:col-span-3 flex flex-col justify-between z-30 pt-0 ${
              textOnRight ? "order-first lg:order-last pl-0 lg:pl-2" : "pr-0 lg:pr-2"
            }`}
          >
            <div className="relative space-y-3 lg:space-y-[1.1vw] pt-0">
              {/* Ribbon */}
              <div
                className={`absolute w-14 lg:w-[5.5vw] max-w-[90px] aspect-[2/3] pointer-events-none z-10 opacity-95 ${s.ribbon}`}
              >
                <Image src={ribbon.src} alt={ribbon.alt} fill sizes="10vw" className="object-contain object-top" />
              </div>

              {/* Eyebrow */}
              <div className="flex items-center gap-2 pt-0.5">
                <span className={`text-xs leading-none ${s.eyebrowMark}`}>◈</span>
                <span
                  className={`font-sans text-[clamp(10px,0.82vw,12px)] tracking-[0.38em] uppercase font-medium leading-none ${s.eyebrow}`}
                >
                  {eyebrow}
                </span>
              </div>

              {/* Headline */}
              <EditorialTitleReveal>
                <h2 className="text-[clamp(28px,3.1vw,46px)] leading-[1.08] tracking-[0.02em]">
                  <span className={`font-display font-medium block ${s.title1}`}>{title[0]}</span>
                  <span className={`font-serif italic font-light block ${s.title2}`}>{title[1]}</span>
                </h2>
              </EditorialTitleReveal>

              {/* Divider */}
              <div className={`w-[45%] h-[1px] bg-gradient-to-r to-transparent flex items-center ${s.rule}`}>
                <div className={`w-1.5 h-1.5 rotate-45 ${s.ruleDot}`} />
              </div>

              <p className={`font-sans text-[clamp(12px,0.85vw,13.5px)] leading-relaxed max-w-[320px] ${s.body}`}>{body}</p>

              {/* CTA: opens the collection panel on this collection */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => openCatalogue(collection)}
                  className={`group inline-flex items-center justify-between gap-4 px-6 py-2.5 lg:px-[1.8vw] lg:py-[0.8vw] rounded-full transition-all duration-300 focus:outline-none cursor-pointer ${s.cta}`}
                >
                  <span className="font-sans text-[clamp(9.5px,0.72vw,11px)] font-semibold tracking-[0.24em] uppercase">
                    {ctaLabel}
                  </span>
                  <svg
                    className="w-3 h-3 transform transition-transform duration-200 group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>

              {/* Category list: jumps to that saree */}
              <nav
                aria-label={`${eyebrow} categories`}
                className="pt-2 lg:pt-[1.5vw] flex lg:flex-col flex-wrap gap-2 lg:gap-0 lg:space-y-[0.55vw] z-30"
              >
                {categories.map((cat, idx) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => select(idx)}
                      aria-pressed={isActive}
                      className="group block text-left focus:outline-none cursor-pointer"
                    >
                      <div
                        className={`flex items-center gap-2 px-3 py-1.5 lg:px-0 lg:py-0 rounded-full lg:rounded-none border lg:border-none lg:bg-transparent shadow-xs lg:shadow-none ${s.chip}`}
                      >
                        <span
                          className={`hidden lg:block h-[1.5px] transition-all duration-300 ${
                            isActive ? s.chipLineOn : s.chipLineOff
                          }`}
                        />
                        <span
                          className={`font-sans text-[11px] lg:text-[clamp(11px,0.85vw,13px)] tracking-[0.22em] lg:tracking-[0.28em] uppercase transition-colors duration-200 ${
                            isActive ? s.chipTextOn : s.chipTextOff
                          }`}
                        >
                          {cat}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </nav>
            </div>
          </motion.div>

          {/* 4-CARD SHOWCASE */}
          <div
            className={`col-span-1 lg:col-span-8 xl:col-span-9 flex flex-col justify-between h-full w-full ${
              textOnRight ? "order-last lg:order-first" : ""
            }`}
          >
            {/* Phones: horizontal snap row. Desktop: 4-column grid */}
            <div
              ref={cardsRef}
              className="flex lg:grid overflow-x-auto lg:overflow-x-visible snap-x snap-mandatory scrollbar-none gap-4 lg:gap-[1.2vw] items-stretch h-[410px] sm:h-[450px] lg:h-[85%] pb-4 lg:pb-0 -mx-5 px-5 lg:mx-0 lg:px-0 grid-cols-2 md:grid-cols-4"
            >
              {sarees.map((saree, idx) => {
                const isSelected = currentIndex === idx;
                return (
                  <motion.div
                    key={saree.id}
                    data-selected={isSelected}
                    style={{ x: cardParallax[idx]?.x, y: cardParallax[idx]?.y }}
                    className="collection-card shrink-0 w-[220px] sm:w-[260px] lg:w-auto snap-center relative flex flex-col h-full group cursor-pointer"
                    onClick={() => setCurrentIndex(idx)}
                  >
                    {/* Portrait: grows upward from a line as the section enters */}
                    <motion.div
                      initial={{ clipPath: "inset(100% 0% 0% 0%)", opacity: 0.25 }}
                      animate={
                        isCardsInView
                          ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
                          : { clipPath: "inset(100% 0% 0% 0%)", opacity: 0.25 }
                      }
                      transition={{ duration: 1.05, delay: idx * 0.18, ease: framerSpringEase }}
                      className={`relative w-full flex-1 rounded-sm overflow-hidden transition-[box-shadow,border-color] duration-500 ${s.card}`}
                    >
                      <Image
                        src={saree.image}
                        alt={`${saree.name} saree, ${saree.subtitle}`}
                        fill
                        sizes="(max-width: 1024px) 260px, 20vw"
                        className="card-photo object-cover object-top transition-all duration-700 ease-out"
                      />

                      {/* Veil + details: on hover (desktop) or on the selected card (touch) */}
                      <div
                        className={`card-reveal absolute inset-0 bg-gradient-to-t opacity-0 transition-opacity duration-400 ease-out pointer-events-none ${s.cardVeil}`}
                      />
                      <div className="card-reveal absolute inset-0 p-4 sm:p-5 flex flex-col justify-end items-center text-center opacity-0 translate-y-4 transition-all duration-400 ease-out pointer-events-none select-none">
                        <span className="font-sans text-[9px] sm:text-[10px] font-semibold tracking-[0.25em] text-[#D4AF37] uppercase mb-1">
                          ◈ {saree.category}
                        </span>
                        <h4 className="font-serif text-lg sm:text-xl font-medium text-[#FAF6F0] tracking-[0.04em] leading-tight mb-1">
                          {saree.name}
                        </h4>
                        <p className="font-sans text-[10px] sm:text-[11px] text-[#FAF6F0]/80 tracking-wide mb-2 line-clamp-2">
                          {saree.craft}
                        </p>
                        <div className="flex items-center gap-2 mb-3">
                          <span className="font-serif text-base sm:text-lg font-semibold text-[#F5E8BE]">
                            {formatPrice(saree.price)}
                          </span>
                          <span className="font-sans text-[9px] text-[#FAF6F0]/60 tracking-wider uppercase">
                            Incl. taxes
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              add(saree.id);
                            }}
                            className="card-action inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF6F0]/15 hover:bg-[#FAF6F0] hover:text-[#1E0409] backdrop-blur-md border border-[#D4AF37]/60 text-[#FAF6F0] text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.18em] uppercase transition-colors shadow-sm cursor-pointer"
                          >
                            Add to bag
                          </button>
                          <Link
                            href={`/sarees/${saree.id}`}
                            onClick={(e) => e.stopPropagation()}
                            className="card-action px-2 py-2 text-[#FAF6F0] hover:text-[#F5E8BE] text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.18em] uppercase underline underline-offset-4 decoration-[#D4AF37]/60"
                          >
                            Details
                          </Link>
                        </div>
                      </div>
                    </motion.div>

                    {/* Name, subtitle and price under the card */}
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={isCardsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                      transition={{ duration: 0.6, delay: 0.2 + idx * 0.18, ease: luxuryEase }}
                      className="pt-2 lg:pt-[0.9vw] text-center flex flex-col items-center select-none"
                    >
                      <h3
                        className={`font-sans text-[clamp(11px,0.85vw,13px)] font-medium tracking-[0.24em] uppercase ${s.name}`}
                      >
                        {saree.name}
                      </h3>
                      <p className={`font-serif italic text-[clamp(11px,0.82vw,13px)] mt-0.5 tracking-wide ${s.price}`}>
                        {saree.subtitle} · {formatPrice(saree.price)}
                      </p>
                      <div className={`h-[1.5px] mt-1.5 transition-all duration-300 ${isSelected ? s.tickOn : s.tickOff}`} />
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>

            {/* Carousel controls (< 01 — 04 >) */}
            <div className={`flex items-center justify-between gap-3 pt-3 select-none ${s.controls}`}>
              <span className={`lg:hidden font-sans text-[10px] tracking-[0.2em] uppercase ${s.swipe}`}>
                Swipe to view ➔
              </span>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => select(currentIndex - 1)}
                  aria-label="Previous saree"
                  className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-200 focus:outline-none cursor-pointer ${s.arrow}`}
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                <div className={`font-serif text-[clamp(11px,0.85vw,13px)] tracking-[0.25em] font-medium px-1 ${s.counter}`}>
                  <span>{String(currentIndex + 1).padStart(2, "0")}</span>
                  <span className="mx-2 opacity-50">—</span>
                  <span className="opacity-60">{String(sarees.length).padStart(2, "0")}</span>
                </div>

                <button
                  type="button"
                  onClick={() => select(currentIndex + 1)}
                  aria-label="Next saree"
                  className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-200 focus:outline-none cursor-pointer ${s.arrow}`}
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
