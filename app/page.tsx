"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Hero from "@/components/hero/Hero";
import SiteNavbar from "@/components/nav/SiteNavbar";
import VideoLoader from "@/components/loader/VideoLoader";
import CollectionSection from "@/components/collection/CollectionSection";
import CorridorSection from "@/components/corridor/CorridorSection";
import ContactSplitSection from "@/components/contact/ContactSplitSection";
import ContactSection from "@/components/contact/ContactSection";
import Footer from "@/components/footer/Footer";
import ZariRibbonSeparator from "@/components/ribbon/ZariRibbonSeparator";

const SilkWeave = dynamic(() => import("@/components/silk/SilkWeave"), {
  ssr: false,
});

export default function Home() {
  const [hasCompletedIntro, setHasCompletedIntro] = useState(false);

  return (
    <main className="min-h-screen bg-[#140306] overflow-x-hidden">
      <VideoLoader onComplete={() => setHasCompletedIntro(true)} />
      <SiteNavbar show={hasCompletedIntro} />
      <Hero startAnimation={hasCompletedIntro} />
      <ZariRibbonSeparator />
      <CollectionSection
        id="new-arrivals"
        collection="new-arrivals"
        theme="light"
        eyebrow="New Arrivals"
        title={["Fresh Weaves,", "Timeless Grace"]}
        body="Contemporary designs with a touch of sacred Indian tradition & regal drape craftsmanship."
        ctaLabel="Discover our arrivals"
        background={{ src: "/new-arrivals/bg-cream.webp", alt: "" }}
        corner={{ src: "/new-arrivals/corner-overlay.webp", alt: "" }}
        ribbon={{ src: "/new-arrivals/watercolor-ribbon.webp", alt: "" }}
      />
      <ZariRibbonSeparator />
      <CollectionSection
        id="heritage"
        collection="heritage"
        theme="dark"
        eyebrow="Heritage Collection"
        title={["Royal Drapes,", "Eternal Majesty"]}
        body="Timeless heirloom weaves handcrafted by master artisans across historic Indian corridors."
        ctaLabel="Explore heritage"
        background={{ src: "/heritage/bg-maroon.webp", alt: "" }}
        corner={{ src: "/heritage/corner-overlay.webp", alt: "" }}
        ribbon={{ src: "/heritage/golden-ribbon.webp", alt: "" }}
      />
      <ZariRibbonSeparator />
      <CorridorSection />
      <ZariRibbonSeparator />
      <SilkWeave />
      <ZariRibbonSeparator />
      <ContactSplitSection />
      <ZariRibbonSeparator />
      <ContactSection />
      <ZariRibbonSeparator />
      <Footer />
    </main>
  );
}


