import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { getFeaturedProducts } from "@/lib/products";
import Link from "next/link";

export default function Home() {
  const featured = getFeaturedProducts();

  return (
    <>
      <Header />

      {/* Hero */}
      <section
        className="min-h-screen flex items-center justify-center px-6 pt-20 relative"
        style={{
          backgroundImage: "url('/hero-fabric.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Dark overlay so text stays readable */}
        <div className="absolute inset-0 bg-black/35" />
        <div className="text-center max-w-3xl relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Wear the <span className="text-btc">Signal</span>
          </h1>
          <p className="text-xl md:text-2xl text-[#a0a0a0] mb-10 leading-relaxed">
            Premium Bitcoin apparel with heat-pressed rubber logos.
            <br />
            Minimal. Built to last. Paid in sats.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/shop"
              className="px-8 py-4 bg-btc text-black font-bold text-lg rounded-xl hover:opacity-90 transition"
            >
              Shop Now ⚡
            </Link>
            <Link
              href="/about"
              className="px-8 py-4 border border-[#333] text-white font-semibold text-lg rounded-xl hover:border-[#555] transition"
            >
              Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-8">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="font-semibold text-lg mb-2">Bitcoin Only</h3>
            <p className="text-[#a0a0a0] text-sm">
              On-chain or Lightning. No fiat rails. No middlemen.
            </p>
          </div>
          <div className="text-center p-8">
            <div className="text-4xl mb-4">🏗️</div>
            <h3 className="font-semibold text-lg mb-2">Premium Quality</h3>
            <p className="text-[#a0a0a0] text-sm">
              Heavyweight blanks. Rubber heat-pressed logos that don&apos;t crack or peel.
            </p>
          </div>
          <div className="text-center p-8">
            <div className="text-4xl mb-4">🤙</div>
            <h3 className="font-semibold text-lg mb-2">By Bitcoiners</h3>
            <p className="text-[#a0a0a0] text-sm">
              Self-hosted. Self-sovereign. No Shopify. No platforms. Just us.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold">Featured</h2>
          <Link href="/shop" className="text-btc hover:underline text-sm font-semibold">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Stack sats. Wear the signal.
        </h2>
        <p className="text-[#a0a0a0] text-lg mb-8">
          Every purchase supports the Bitcoin circular economy.
        </p>
        <Link
          href="/shop"
          className="inline-block px-8 py-4 bg-btc text-black font-bold text-lg rounded-xl hover:opacity-90 transition"
        >
          Shop Now ⚡
        </Link>
      </section>

      <Footer />
    </>
  );
}
