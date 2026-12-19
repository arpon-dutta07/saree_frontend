import type { Metadata } from "next";
import { Cormorant_Garamond, Cinzel, Inter } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/motion/SmoothScrollProvider";
import { StoreProvider } from "@/lib/store";
import ShopOverlays from "@/components/shop/ShopOverlays";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aarohi | Haute Couture Handwoven Sarees",
  description: "Timeless drapes for modern stories. Premium handwoven ethnic sarees and artisanal collections.",
  // Tab icons come from app/icon.png and app/apple-icon.png; /favicon.ico covers old browsers.
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${cinzel.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Returning visitors skip the intro video (see VideoLoader). Runs before first paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("aarohi-intro-seen")&&!/[?&]intro\\b/.test(location.search))document.documentElement.dataset.intro="skip"}catch(e){}`,
          }}
        />
      </head>
      <body className="antialiased min-h-screen bg-[#140306] text-[#FAF6F0]">
        <SmoothScrollProvider>
          <StoreProvider>
            {children}
            <ShopOverlays />
          </StoreProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
