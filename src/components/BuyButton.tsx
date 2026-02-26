"use client";

import { useState } from "react";

export default function BuyButton({
  productId,
  inStock,
  selectedSize,
}: {
  productId: string;
  inStock: boolean;
  selectedSize?: string;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleBuy() {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId,
          size: selectedSize,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      // Redirect to BTCPay checkout
      window.location.href = data.checkoutLink;
    } catch {
      setError("Failed to connect to payment server");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        onClick={handleBuy}
        disabled={!inStock || loading}
        className="w-full py-4 bg-btc text-black font-bold text-lg rounded-xl hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {!inStock
          ? "Sold Out"
          : loading
          ? "Creating Invoice..."
          : "Buy with Bitcoin ⚡"}
      </button>
      {error && (
        <p className="text-red-500 text-sm mt-2 text-center">{error}</p>
      )}
      <p className="text-[#666] text-xs mt-4 text-center">
        Powered by BTCPay Server. On-chain & Lightning accepted.
      </p>
    </div>
  );
}
