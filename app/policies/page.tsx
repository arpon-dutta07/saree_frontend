import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shipping, Care & Policies | Aarohi",
  description: "How Aarohi ships, exchanges and cares for handwoven sarees, and how we treat your details.",
};

const SECTIONS = [
  {
    id: "shipping",
    title: "Shipping",
    body: [
      "Every saree ships free and fully insured anywhere in India, packed flat in a muslin wrap and a keepsake box.",
      "Ready pieces leave the atelier in 2 to 4 working days. Handwoven pieces made to order take 3 to 6 weeks, and the concierge confirms the date before you pay.",
      "International shipping is arranged on request. Duties and taxes at the destination are paid by the buyer.",
    ],
  },
  {
    id: "returns",
    title: "Returns & Exchanges",
    body: [
      "Unworn sarees with their tags and box can be exchanged or returned within 7 days of delivery. Write to the concierge and we collect it from your door.",
      "Made-to-order, altered and sale pieces cannot be returned, but we will always help with a fall, a blouse or a fix.",
      "Refunds go back to the original payment method within 7 working days of the saree reaching us.",
    ],
  },
  {
    id: "care",
    title: "Saree Care",
    body: [
      "Dry clean only, and only with a cleaner who knows silk. Never wring or machine wash handwoven zari.",
      "Store each saree folded in soft muslin, away from direct light, and refold it along new lines every few months so the creases do not set.",
      "Keep perfume and deodorant away from the zari. Air the saree in the shade after wearing.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy",
    body: [
      "This site does not have accounts and does not track you. Your bag is kept only in your own browser.",
      "When you write to the concierge, place an order or join the Atelier Circle, we use your name, email, phone and address only to reply, deliver and send what you asked for.",
      "We never sell or share your details. Ask us at any time to see or delete them.",
    ],
  },
  {
    id: "terms",
    title: "Terms",
    body: [
      "Prices are in Indian rupees and include taxes. An order is confirmed once the payment goes through. Payments are handled by Razorpay, and Aarohi never sees your card or UPI details.",
      "Handwoven sarees vary slightly in colour and weave from the photographs. That is the mark of the hand, not a defect.",
      "Aarohi is a concept saree house made as a design study. The products, prices and contact details on this site are examples.",
    ],
  },
];

export default function PoliciesPage() {
  return (
    <main className="min-h-screen bg-[#FAF6F0] text-[#1E0409]">
      <header className="border-b border-[#E5DACB] bg-[#140306] text-[#FAF6F0]">
        <div className="max-w-[880px] mx-auto px-6 py-5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group" aria-label="Back to Aarohi home">
            <span className="block w-10 h-10 rounded-full bg-[#4A0E17] p-2 border border-[#D4AF37]/50 transition-transform group-hover:scale-105">
              <span className="relative block w-full h-full">
                <Image src="/brand/aarohi-lotus.png" alt="" fill sizes="40px" className="object-contain" />
              </span>
            </span>
            <span className="font-display text-lg font-semibold tracking-[0.1em]">Aarohi</span>
          </Link>
          <Link
            href="/"
            className="font-sans text-[10.5px] font-semibold tracking-[0.24em] uppercase text-[#FAF6F0]/80 hover:text-[#D4AF37] transition-colors"
          >
            ← Back to the house
          </Link>
        </div>
      </header>

      <div className="max-w-[880px] mx-auto px-6 py-14 sm:py-20">
        <span className="block font-sans text-[11px] font-semibold tracking-[0.34em] uppercase text-[#8C6D58]">
          Client Care
        </span>
        <h1 className="mt-3 text-[clamp(36px,5vw,56px)] leading-[1.05]">
          <span className="font-display font-medium">Shipping, Care </span>
          <span className="font-serif italic font-light text-[#8B1E3F]">& Policies</span>
        </h1>

        <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-2">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="px-4 py-2 rounded-full border border-[#1E0409]/15 font-sans text-[10.5px] font-semibold tracking-[0.18em] uppercase hover:bg-[#4A0E17] hover:text-[#FAF6F0] hover:border-[#4A0E17] transition-colors"
            >
              {s.title}
            </a>
          ))}
        </nav>

        <div className="mt-12 divide-y divide-[#E5DACB]">
          {SECTIONS.map((s) => (
            <section key={s.id} id={s.id} className="py-10 scroll-mt-6">
              <h2 className="font-serif text-[clamp(26px,3vw,34px)] font-medium">{s.title}</h2>
              <ul className="mt-4 space-y-3 font-sans text-[15px] leading-relaxed text-[#5E4A3F]">
                {s.body.map((line) => (
                  <li key={line} className="flex gap-3">
                    <span className="text-[#A47148] text-xs mt-1.5" aria-hidden="true">
                      ◈
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <p className="mt-6 font-sans text-sm text-[#7A6458]">
          Questions? Write to{" "}
          <a href={`mailto:${SITE.email}`} className="text-[#4A0E17] font-medium underline-offset-4 hover:underline">
            {SITE.email}
          </a>{" "}
          or call{" "}
          <a href={`tel:${SITE.phone.tel}`} className="text-[#4A0E17] font-medium underline-offset-4 hover:underline">
            {SITE.phone.display}
          </a>
          , {SITE.hours}.
        </p>
      </div>
    </main>
  );
}
