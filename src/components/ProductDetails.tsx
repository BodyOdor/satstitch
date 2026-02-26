"use client";

import { useState } from "react";
import BuyButton from "./BuyButton";

interface Props {
  productId: string;
  inStock: boolean;
  sizes?: string[];
}

export default function ProductDetails({ productId, inStock, sizes }: Props) {
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    sizes ? sizes[0] : undefined
  );

  return (
    <>
      {sizes && (
        <div className="mb-6">
          <label className="text-sm text-[#666] uppercase tracking-wider block mb-2">
            Size
          </label>
          <div className="flex gap-2">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-4 py-2 border rounded-lg transition text-sm ${
                  selectedSize === size
                    ? "border-btc text-btc"
                    : "border-[#333] hover:border-btc"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      <BuyButton
        productId={productId}
        inStock={inStock}
        selectedSize={selectedSize}
      />
    </>
  );
}
