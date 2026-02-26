"use client";

import { useState, useEffect, useCallback } from "react";

interface Order {
  id: number;
  invoice_id: string;
  product_id: string;
  product_name: string;
  size: string | null;
  price: number;
  name: string | null;
  address1: string | null;
  address2: string | null;
  city: string | null;
  state: string | null;
  zip: string | null;
  country: string;
  email: string | null;
  notes: string | null;
  status: string;
  created_at: string;
  shipped_at: string | null;
}

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = useCallback(async () => {
    const res = await fetch("/api/admin/orders");
    const data = await res.json();
    setOrders(data.orders || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  async function handleAction(invoiceId: string, action: "ship" | "delete") {
    const endpoint = action === "ship" ? "/api/admin/orders/ship" : "/api/admin/orders/delete";
    await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ invoiceId }),
    });
    fetchOrders();
  }

  async function handlePurgeShipped() {
    if (!confirm("Delete ALL shipped orders? This permanently removes customer data.")) return;
    await fetch("/api/admin/orders/purge", { method: "POST" });
    fetchOrders();
  }

  function formatAddress(o: Order): string {
    const parts = [o.name, o.address1, o.address2, `${o.city}, ${o.state} ${o.zip}`, o.country].filter(Boolean);
    return parts.join("\n");
  }

  function copyAddress(o: Order) {
    navigator.clipboard.writeText(formatAddress(o));
  }

  function printLabel(o: Order) {
    const params = new URLSearchParams({
      name: o.name || "",
      address1: o.address1 || "",
      address2: o.address2 || "",
      city: o.city || "",
      state: o.state || "",
      zip: o.zip || "",
      country: o.country || "US",
      product: o.product_name,
      size: o.size || "",
    });
    window.open(`/admin/label?${params}`, "_blank");
  }

  const statusColors: Record<string, string> = {
    paid: "text-yellow-400",
    ready: "text-btc",
    shipped: "text-green-400",
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="text-[#666]">Loading orders...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">📦 Orders</h1>
          <button
            onClick={handlePurgeShipped}
            className="px-4 py-2 bg-red-900/50 text-red-400 rounded-lg hover:bg-red-900 transition text-sm"
          >
            🗑️ Purge Shipped Orders
          </button>
        </div>

        {orders.length === 0 ? (
          <p className="text-[#666] text-center py-20">No orders yet.</p>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-[#111] border border-[#222] rounded-xl p-6"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-bold text-lg">{order.product_name}</span>
                      {order.size && (
                        <span className="text-sm bg-[#222] px-2 py-0.5 rounded">
                          {order.size}
                        </span>
                      )}
                      <span className="text-btc font-bold">${order.price}</span>
                      <span className={`text-sm uppercase font-bold ${statusColors[order.status] || "text-[#666]"}`}>
                        {order.status}
                      </span>
                    </div>

                    {order.name ? (
                      <div className="text-[#a0a0a0] text-sm whitespace-pre-line mb-2">
                        {formatAddress(order)}
                      </div>
                    ) : (
                      <p className="text-yellow-500/70 text-sm mb-2">
                        ⏳ Waiting for shipping info...
                      </p>
                    )}

                    {order.email && (
                      <p className="text-[#555] text-xs">📧 {order.email}</p>
                    )}
                    {order.notes && (
                      <p className="text-[#555] text-xs mt-1">📝 {order.notes}</p>
                    )}
                    <p className="text-[#333] text-xs mt-2">
                      Invoice: {order.invoice_id} · {order.created_at}
                    </p>
                  </div>

                  <div className="flex gap-2 ml-4">
                    {order.name && (
                      <>
                        <button
                          onClick={() => copyAddress(order)}
                          className="px-3 py-2 bg-[#222] rounded-lg hover:bg-[#333] transition text-sm"
                          title="Copy address"
                        >
                          📋
                        </button>
                        <button
                          onClick={() => printLabel(order)}
                          className="px-3 py-2 bg-blue-900/50 text-blue-400 rounded-lg hover:bg-blue-900 transition text-sm"
                          title="Print shipping label"
                        >
                          🖨️
                        </button>
                      </>
                    )}
                    {order.status === "ready" && (
                      <button
                        onClick={() => handleAction(order.invoice_id, "ship")}
                        className="px-3 py-2 bg-green-900/50 text-green-400 rounded-lg hover:bg-green-900 transition text-sm"
                      >
                        ✅ Shipped
                      </button>
                    )}
                    <button
                      onClick={() => handleAction(order.invoice_id, "delete")}
                      className="px-3 py-2 bg-red-900/30 text-red-400/70 rounded-lg hover:bg-red-900 transition text-sm"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
