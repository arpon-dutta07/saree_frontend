"use client";

import dynamic from "next/dynamic";

// The bag and the collection panel are only needed after a click,
// so they load after the page instead of with it.
const CataloguePanel = dynamic(() => import("./CataloguePanel"), { ssr: false });
const BagDrawer = dynamic(() => import("./BagDrawer"), { ssr: false });

export default function ShopOverlays() {
  return (
    <>
      <CataloguePanel />
      <BagDrawer />
    </>
  );
}
