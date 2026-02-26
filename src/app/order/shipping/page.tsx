import { Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ShippingForm from "@/components/ShippingForm";

export default function ShippingPage() {
  return (
    <>
      <Header />
      <main className="max-w-2xl mx-auto px-6 pt-28 pb-20">
        <Suspense
          fallback={
            <p className="text-[#666] text-center py-20">Loading...</p>
          }
        >
          <ShippingForm />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
