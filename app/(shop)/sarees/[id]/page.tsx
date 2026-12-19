import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/product/ProductDetail";
import { COLLECTION_LABELS, PRODUCTS, formatPrice, getProduct, productsIn } from "@/lib/products";

type Props = { params: { id: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }: Props): Metadata {
  const p = getProduct(params.id);
  if (!p) return {};
  return {
    title: `${p.name}, ${p.category} | Aarohi`,
    description: p.story,
    openGraph: { title: `${p.name} | Aarohi`, description: p.story, images: [p.image] },
  };
}

export default function SareePage({ params }: Props) {
  const product = getProduct(params.id);
  if (!product) notFound();

  const more = productsIn(product.collection)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <>
      <ProductDetail product={product} />

      <section aria-labelledby="more-title" className="max-w-[1180px] mx-auto px-5 sm:px-8 mt-20 md:mt-28">
        <div className="flex items-end justify-between gap-4 border-b border-[#E5DACB] pb-4">
          <h2 id="more-title" className="font-serif text-3xl sm:text-4xl">
            More from {COLLECTION_LABELS[product.collection]}
          </h2>
        </div>
        <ul className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6">
          {more.map((p) => (
            <li key={p.id}>
              <Link href={`/sarees/${p.id}`} className="group block">
                <div className="relative aspect-[2/3] rounded-sm overflow-hidden bg-[#E5DACB]">
                  <Image
                    src={p.image}
                    alt={`${p.name} saree, ${p.subtitle}`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 280px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <span className="mt-3 block font-sans text-[9.5px] font-semibold tracking-[0.24em] uppercase text-[#A67C2E]">
                  {p.category}
                </span>
                <span className="block font-serif text-xl leading-tight group-hover:text-[#8B1E3F] transition-colors">
                  {p.name}
                </span>
                <span className="block font-serif text-base text-[#7A6458]">{formatPrice(p.price)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
