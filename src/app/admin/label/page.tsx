"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function LabelContent() {
  const params = useSearchParams();
  const name = params.get("name") || "";
  const address1 = params.get("address1") || "";
  const address2 = params.get("address2") || "";
  const city = params.get("city") || "";
  const state = params.get("state") || "";
  const zip = params.get("zip") || "";
  const country = params.get("country") || "US";
  const product = params.get("product") || "";
  const size = params.get("size") || "";

  return (
    <>
      <style jsx global>{`
        @media print {
          body { margin: 0; padding: 0; }
          .no-print { display: none !important; }
        }
        @page {
          size: 4in 6in;
          margin: 0.25in;
        }
      `}</style>

      <div className="no-print" style={{ padding: "20px", background: "#111", textAlign: "center" }}>
        <button
          onClick={() => window.print()}
          style={{
            padding: "12px 32px",
            background: "#f7931a",
            color: "#000",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          🖨️ Print Label
        </button>
      </div>

      <div
        style={{
          width: "4in",
          minHeight: "6in",
          padding: "0.5in",
          fontFamily: "Arial, Helvetica, sans-serif",
          color: "#000",
          background: "#fff",
        }}
      >
        {/* From */}
        <div style={{ fontSize: "11px", marginBottom: "0.6in", color: "#333" }}>
          <strong>SatStitch</strong>
          <br />
          Winston-Salem, NC
        </div>

        {/* To */}
        <div style={{ fontSize: "16px", lineHeight: "1.6" }}>
          <strong style={{ fontSize: "18px" }}>{name}</strong>
          <br />
          {address1}
          {address2 && (
            <>
              <br />
              {address2}
            </>
          )}
          <br />
          {city}, {state} {zip}
          {country !== "US" && (
            <>
              <br />
              {country}
            </>
          )}
        </div>

        {/* Order info */}
        <div
          style={{
            marginTop: "0.5in",
            paddingTop: "0.2in",
            borderTop: "1px dashed #ccc",
            fontSize: "11px",
            color: "#666",
          }}
        >
          {product}{size ? ` — ${size}` : ""}
        </div>
      </div>
    </>
  );
}

export default function LabelPage() {
  return (
    <Suspense fallback={<div style={{ padding: "20px", color: "#666" }}>Loading...</div>}>
      <LabelContent />
    </Suspense>
  );
}
