"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

export default function ShippingForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const invoiceId = searchParams.get("invoiceId");

  const [form, setForm] = useState({
    name: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    zip: "",
    country: "US",
    email: "",
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!invoiceId) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold mb-4">Missing Order Info</h1>
        <p className="text-[#a0a0a0]">No invoice ID found. Please contact us if you need help.</p>
      </div>
    );
  }

  function updateField(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!form.name || !form.address1 || !form.city || !form.state || !form.zip) {
      setError("Please fill in all required fields.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/order/shipping", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invoiceId, ...form }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Something went wrong");
        return;
      }

      router.push("/order/success");
    } catch {
      setError("Failed to save shipping info. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full px-4 py-3 bg-[#111] border border-[#333] rounded-lg text-white placeholder-[#555] focus:border-btc focus:outline-none transition";

  return (
    <>
      <div className="text-center mb-10">
        <div className="text-5xl mb-4">📦</div>
        <h1 className="text-3xl font-bold mb-2">Where should we ship it?</h1>
        <p className="text-[#a0a0a0]">
          Payment confirmed! Enter your shipping address below.
        </p>
        <p className="text-[#555] text-sm mt-2">
          🔒 Your info is stored locally and deleted after shipping.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm text-[#666] uppercase tracking-wider block mb-1">
            Full Name *
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="Satoshi Nakamoto"
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className="text-sm text-[#666] uppercase tracking-wider block mb-1">
            Address *
          </label>
          <input
            type="text"
            value={form.address1}
            onChange={(e) => updateField("address1", e.target.value)}
            placeholder="123 Lightning Lane"
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className="text-sm text-[#666] uppercase tracking-wider block mb-1">
            Apt / Suite / Unit
          </label>
          <input
            type="text"
            value={form.address2}
            onChange={(e) => updateField("address2", e.target.value)}
            placeholder="Apt 21M"
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-[#666] uppercase tracking-wider block mb-1">
              City *
            </label>
            <input
              type="text"
              value={form.city}
              onChange={(e) => updateField("city", e.target.value)}
              placeholder="Miami"
              className={inputClass}
              required
            />
          </div>
          <div>
            <label className="text-sm text-[#666] uppercase tracking-wider block mb-1">
              State *
            </label>
            <input
              type="text"
              value={form.state}
              onChange={(e) => updateField("state", e.target.value)}
              placeholder="FL"
              className={inputClass}
              maxLength={2}
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-[#666] uppercase tracking-wider block mb-1">
              ZIP Code *
            </label>
            <input
              type="text"
              value={form.zip}
              onChange={(e) => updateField("zip", e.target.value)}
              placeholder="33101"
              className={inputClass}
              required
            />
          </div>
          <div>
            <label className="text-sm text-[#666] uppercase tracking-wider block mb-1">
              Country
            </label>
            <select
              value={form.country}
              onChange={(e) => updateField("country", e.target.value)}
              className={inputClass}
            >
              <option value="US">United States</option>
              <option value="CA">Canada</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-sm text-[#666] uppercase tracking-wider block mb-1">
            Email (optional — for tracking updates only)
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>

        <div>
          <label className="text-sm text-[#666] uppercase tracking-wider block mb-1">
            Order Notes (optional)
          </label>
          <textarea
            value={form.notes}
            onChange={(e) => updateField("notes", e.target.value)}
            placeholder="Any special requests?"
            className={inputClass + " h-24 resize-none"}
          />
        </div>

        {error && (
          <p className="text-red-500 text-sm text-center">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 bg-btc text-black font-bold text-lg rounded-xl hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed mt-6"
        >
          {loading ? "Saving..." : "Submit Shipping Info"}
        </button>
      </form>
    </>
  );
}
