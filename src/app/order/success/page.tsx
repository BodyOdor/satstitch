import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function OrderSuccess() {
  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-6 pt-28 pb-20 text-center">
        <div className="text-6xl mb-6">⚡</div>
        <h1 className="text-4xl font-bold mb-4">Payment Received!</h1>
        <p className="text-[#a0a0a0] text-lg mb-8">
          Thank you for your order. We&apos;ll get your gear shipped out ASAP.
        </p>
        <Link
          href="/shop"
          className="inline-block px-8 py-4 bg-btc text-black font-bold text-lg rounded-xl hover:opacity-90 transition"
        >
          Continue Shopping
        </Link>
      </main>
      <Footer />
    </>
  );
}
