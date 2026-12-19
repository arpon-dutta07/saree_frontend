"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { useStore } from "@/lib/store";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { SITE } from "@/lib/site";

const navLinks = [
  { label: "SAREES", href: "/#corridor" },
  { label: "NEW ARRIVALS", href: "/#new-arrivals" },
  { label: "HERITAGE", href: "/#heritage" },
  { label: "LIVING SILK", href: "/#silk-canvas" },
  { label: "STYLING", href: "/#private-styling" },
  { label: "CONCIERGE", href: "/#contact" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

// The one navbar for the whole site: clear over the home hero, a dark glass bar
// once you scroll (always, on other pages), hidden while scrolling down and
// back on the way up.
export default function SiteNavbar({ show }: { show: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { count, openBag, openCatalogue } = useStore();
  const { lenis } = useSmoothScroll();
  const { scrollY } = useScroll();
  const isHome = usePathname() === "/";

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 40);
    if (y < 480 || y < prev - 2) setHidden(false);
    else if (y > prev + 2) setHidden(true);
  });

  // Freeze the page behind the phone menu
  useEffect(() => {
    if (menuOpen) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
  }, [menuOpen, lenis]);

  const iconClass =
    "relative p-1.5 hover:text-[#D4AF37] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37] rounded-sm cursor-pointer";
  const svgClass = "w-5 h-5 md:w-[clamp(17px,1.4vw,22px)] md:h-[clamp(17px,1.4vw,22px)]";

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={show ? { opacity: 1, y: hidden && !menuOpen ? "-100%" : 0 } : { opacity: 0, y: -16 }}
        transition={{ duration: hidden ? 0.45 : 0.9, ease: EASE }}
        className={`fixed top-0 inset-x-0 z-[90] h-16 md:h-[clamp(60px,6.2vw,96px)] transition-[background-color,border-color,backdrop-filter] duration-500 border-b ${
          !isHome
            ? "bg-[#140306] border-[#D4AF37]/15"
            : solid
              ? "bg-[#140306]/80 backdrop-blur-md border-[#D4AF37]/15"
              : "bg-transparent border-transparent"
        }`}
      >
        <header className="relative w-full h-full px-4 sm:px-[3.5%] flex items-center justify-between select-none">
          {/* Phone menu button */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="p-2 -ml-2 text-[#FAF6F0] hover:text-[#D4AF37] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]/50 rounded-sm transition-colors cursor-pointer"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>
          </div>

          {/* Seal + links, centred */}
          <div className="flex items-center gap-2.5 md:absolute md:left-1/2 md:-translate-x-1/2 md:gap-[1.6vw] h-full">
            <a
              href={isHome ? "#top" : "/"}
              className="flex items-center gap-2.5 group focus:outline-none"
              aria-label={isHome ? "Aarohi, back to top" : "Aarohi, home"}
            >
              <span className="block shrink-0 w-10 h-10 md:w-[clamp(40px,3.8vw,56px)] md:h-[clamp(40px,3.8vw,56px)] rounded-full bg-[#4A0E17] p-2 md:p-[clamp(7px,0.68vw,10px)] shadow-lg border border-[#D4AF37]/40 transition-transform duration-300 group-hover:scale-105">
                <span className="relative block w-full h-full">
                  <Image src="/brand/aarohi-lotus.png" alt="" fill sizes="56px" className="object-contain" priority />
                </span>
              </span>
              <span className="md:hidden font-display text-[17px] font-semibold tracking-[0.1em] text-[#FAF6F0]">Aarohi</span>
            </a>

            <nav
              aria-label="Main"
              className="hidden md:flex flex-nowrap items-center gap-[1.2vw] lg:gap-[1.6vw] xl:gap-[1.8vw] px-[1.6vw] lg:px-[2.2vw] py-[0.45vw] lg:py-[0.5vw] rounded-full bg-black/40 backdrop-blur-md border border-[#D4AF37]/20 shadow-md"
            >
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="whitespace-nowrap text-[clamp(9.5px,0.78vw,11.5px)] font-sans font-medium tracking-[0.16em] lg:tracking-[0.2em] text-[#FAF6F0]/85 hover:text-[#D4AF37] transition-colors duration-200 leading-none py-1"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Search + bag */}
          <div className="ml-auto flex items-center justify-end gap-2 sm:gap-[1vw] text-[#FAF6F0]/90">
            <button type="button" onClick={() => openCatalogue("all")} aria-label="Search sarees" className={iconClass}>
              <svg className={svgClass} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.75">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
              </svg>
            </button>

            <button
              type="button"
              onClick={openBag}
              aria-label={count ? `Bag, ${count} ${count === 1 ? "item" : "items"}` : "Bag, empty"}
              className={iconClass}
            >
              <svg className={svgClass} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.75">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" strokeLinecap="round" />
              </svg>
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 420, damping: 18 }}
                    className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 bg-[#8B1E3F] text-white text-[9.5px] font-bold rounded-full flex items-center justify-center border border-[#D4AF37]/60"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </header>
      </motion.div>

      {/* Phone menu */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-[100] md:hidden" role="dialog" aria-modal="true" aria-label="Menu">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
              aria-hidden="true"
            />

            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              data-lenis-prevent
              className="relative w-[85%] max-w-[340px] h-full bg-[#140306] border-r border-[#D4AF37]/35 shadow-2xl flex flex-col justify-between p-6 overflow-y-auto text-[#FAF6F0]"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#FAF6F0]/15">
                  <div className="flex items-center gap-3">
                    <span className="block w-10 h-10 rounded-full bg-[#4A0E17] p-2 border border-[#D4AF37]/50">
                      <span className="relative block w-full h-full">
                        <Image src="/brand/aarohi-lotus.png" alt="" fill sizes="40px" className="object-contain" />
                      </span>
                    </span>
                    <div>
                      <h2 className="font-display text-lg font-semibold tracking-[0.1em] text-[#FAF6F0]">Aarohi</h2>
                      <p className="font-sans text-[8px] font-semibold tracking-[0.3em] uppercase text-[#D4AF37]">
                        Handwoven Sarees
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                    className="p-2 -mr-2 text-[#FAF6F0]/80 hover:text-white transition-colors cursor-pointer"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <nav className="mt-8 space-y-4">
                  {navLinks.map((link, idx) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-center justify-between py-2 border-b border-[#FAF6F0]/5 text-[#FAF6F0] hover:text-[#D4AF37] transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-[#D4AF37] text-xs opacity-70 group-hover:opacity-100 transition-opacity">◈</span>
                        <span className="font-display text-base tracking-[0.14em]">{link.label}</span>
                      </div>
                      <span className="font-serif italic text-xs text-[#FAF6F0]/40 group-hover:text-[#D4AF37] transition-colors">
                        0{idx + 1}
                      </span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-[#FAF6F0]/15 space-y-3">
                <span className="block font-sans text-[9px] font-semibold tracking-[0.35em] text-[#D4AF37] uppercase">
                  Atelier Concierge
                </span>
                <a
                  href={`mailto:${SITE.email}`}
                  className="block font-serif text-sm text-[#FAF6F0]/90 hover:text-[#D4AF37] transition-colors"
                >
                  {SITE.email}
                </a>
                <a href={`tel:${SITE.phone.tel}`} className="block font-sans text-[12px] text-[#FAF6F0]/75 hover:text-[#D4AF37]">
                  {SITE.phone.display}
                </a>
                <p className="font-sans text-[11px] text-[#FAF6F0]/60">
                  {SITE.studios[0].name} · {SITE.studios[0].city}
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
