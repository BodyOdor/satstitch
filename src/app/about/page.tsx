import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — SatStitch",
  description:
    "SatStitch is a Bitcoin-only apparel brand. No fiat. No middlemen. Just premium gear for the Bitcoin community.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-6 pt-28 pb-20">
        <h1 className="text-4xl md:text-5xl font-bold mb-8">About SatStitch</h1>

        <div className="space-y-6 text-[#a0a0a0] text-lg leading-relaxed">
          <p>
            SatStitch exists because Bitcoin deserves better merch.
          </p>
          <p>
            Not cheap screen prints on thin cotton. Not dropshipped garbage with a
            logo slapped on it. We make premium apparel with{" "}
            <span className="text-white font-medium">
              heat-pressed rubber Bitcoin logos
            </span>{" "}
            that look clean, feel substantial, and last.
          </p>
          <p>
            We only accept Bitcoin. On-chain or Lightning — your choice. No fiat
            payment rails, no Stripe, no PayPal. This is a circular economy
            business, built on Bitcoin, for Bitcoiners.
          </p>
          <p>
            Our site is self-hosted. Our payments are processed through BTCPay
            Server. We don&apos;t use Shopify. We don&apos;t rent our store from
            anyone. We own our stack, just like we own our keys.
          </p>
          <p className="text-btc font-semibold text-xl mt-8">
            Stack sats. Wear the signal. ⚡
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
