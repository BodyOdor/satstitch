import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductDetails from "@/components/ProductDetails";
import { products, getProduct } from "@/lib/products";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) return {};
  return {
    title: `${product.name} — SatStitch`,
    description: product.description,
    openGraph: {
      title: `${product.name} — SatStitch`,
      description: product.description,
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-4">
          {/* Image */}
          <div className="aspect-square bg-[#161616] rounded-xl border border-[#222] relative overflow-hidden">
            {product.images[0] ? (
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-8xl opacity-20">₿</div>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">{product.name}</h1>
            <p className="text-[#a0a0a0] text-lg leading-relaxed mb-6">
              {product.description}
            </p>

            <div className="text-3xl font-bold text-btc mb-6">
              ${product.price}
              <span className="text-sm text-[#666] ml-2 font-normal">
                ⚡ paid in sats
              </span>
            </div>

            <ProductDetails
              productId={product.id}
              inStock={product.inStock}
              sizes={product.sizes}
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
