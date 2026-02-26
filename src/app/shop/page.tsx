import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { products } from "@/lib/products";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop — SatStitch",
  description:
    "Browse premium Bitcoin t-shirts, hats, hoodies, and gold lapel pins. Pay with Bitcoin or Lightning.",
};

const categories = [
  {
    slug: "shirt",
    label: "Tees",
    description: "Premium heavyweight tees with heat-pressed Bitcoin logo.",
    price: 50,
  },
  {
    slug: "hat",
    label: "Hats",
    description: "Structured caps with heat-pressed Bitcoin logo.",
    price: 40,
  },
  {
    slug: "hoodie",
    label: "Hoodies",
    description: "Heavyweight hoodies with heat-pressed Bitcoin logo.",
    price: 85,
  },
  {
    slug: "pin",
    label: "Lapel Pin",
    description: "Polished gold Bitcoin lapel pin. Premium weight and finish.",
    price: 20,
  },
];

export default function ShopPage() {
  return (
    <>
      <Header />
      <main className="max-w-6xl mx-auto px-6 pt-28 pb-20">
        <h1 className="text-4xl font-bold mb-2">Shop</h1>
        <p className="text-[#a0a0a0] mb-10">
          All products. All Bitcoin. All quality.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {categories.map((cat) => {
            // Get the first featured product image for this category
            const featured = products.find(
              (p) => p.category === cat.slug && p.featured
            );
            const imgSrc = featured?.images[0];

            return (
              <Link
                key={cat.slug}
                href={cat.slug === "pin" ? `/product/btc-pin-gold` : `/shop/${cat.slug}`}
                className="group block bg-[#161616] rounded-xl border border-[#222] hover:border-[#f7931a]/40 transition-all duration-300 overflow-hidden"
              >
                <div className="aspect-[4/3] bg-[#1a1a1a] relative overflow-hidden">
                  {imgSrc ? (
                    <Image
                      src={imgSrc}
                      alt={cat.label}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-6xl opacity-20 group-hover:opacity-30 transition">
                        ₿
                      </div>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h2 className="font-bold text-2xl group-hover:text-btc transition">
                    {cat.label}
                  </h2>
                  <p className="text-[#a0a0a0] text-sm mt-1">
                    {cat.description}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-btc font-bold">
                      {cat.slug === "pin" ? `$${cat.price}` : `From $${cat.price}`}
                    </span>
                    <span className="text-xs text-[#666]">⚡ Lightning accepted</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </main>
      <Footer />
    </>
  );
}
