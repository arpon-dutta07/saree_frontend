import SiteNavbar from "@/components/nav/SiteNavbar";
import Footer from "@/components/footer/Footer";
import ZariRibbonSeparator from "@/components/ribbon/ZariRibbonSeparator";

// Saree pages, checkout and order pages: the same navbar and footer as the home page.
export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteNavbar show />
      <main className="min-h-screen bg-[#FAF6F0] text-[#1E0409] pt-24 md:pt-[clamp(96px,9vw,136px)] pb-16 md:pb-24">
        {children}
      </main>
      <ZariRibbonSeparator />
      <Footer />
    </>
  );
}
