import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { products, getProductsByCategory } from "@/lib/products";
import type { Product } from "@/lib/products";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

const categoryMeta: Record<string, { title: string; heading: string; description: string }> = {
  shirt: {
    title: "Bitcoin Tees — SatStitch",
    heading: "Bitcoin Logo Tees",
    description: "Premium heavyweight tees with heat-pressed rubber Bitcoin logo. Choose your colorway.",
  },
  hat: {
    title: "Bitcoin Hats — SatStitch",
    heading: "Bitcoin Logo Hats",
    description: "Structured caps with heat-pressed rubber Bitcoin logo. Choose your colorway.",
  },
  hoodie: {
    title: "Bitcoin Hoodies — SatStitch",
    heading: "Bitcoin Logo Hoodies",
    description: "Heavyweight hoodies with heat-pressed rubber Bitcoin logo. Choose your colorway.",
  },
};

const validCategories = ["shirt", "hat", "hoodie"];

export function generateStaticParams() {
  return validCategories.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const meta = categoryMeta[category];
  if (!meta) return {};
  return { title: meta.title, description: meta.description };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!validCategories.includes(category)) notFound();

  const meta = categoryMeta[category];
  const categoryProducts = getProductsByCategory(category as Product["category"]);

  return (
    <>
      <Header />
      <main className="max-w-6xl mx-auto px-6 pt-28 pb-20">
        <Link
          href="/shop"
          className="text-[#a0a0a0] hover:text-white text-sm mb-6 inline-block transition"
        >
          ← Back to Shop
        </Link>

        <h1 className="text-4xl font-bold mb-2 mt-4">{meta.heading}</h1>
        <p className="text-[#a0a0a0] mb-10">{meta.description}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categoryProducts
            .filter((p) => p.inStock)
            .map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.id}`}
                className="group block bg-[#161616] rounded-xl border border-[#222] hover:border-[#f7931a]/40 transition-all duration-300 overflow-hidden"
              >
                <div className="aspect-square bg-[#1a1a1a] relative overflow-hidden">
                  {product.images[0] ? (
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-6xl opacity-20">₿</div>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold group-hover:text-btc transition">
                    {product.colorLabel || product.name}
                  </h3>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-btc font-bold">${product.price}</span>
                    <span className="text-xs text-[#666]">⚡</span>
                  </div>
                </div>
              </Link>
            ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
