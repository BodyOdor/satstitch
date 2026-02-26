import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  const imgSrc = product.images[0];

  return (
    <Link
      href={`/product/${product.id}`}
      className="group block bg-[#161616] rounded-xl border border-[#222] hover:border-[#f7931a]/40 transition-all duration-300 overflow-hidden"
    >
      {/* Image */}
      <div className="aspect-square bg-[#1a1a1a] relative overflow-hidden">
        {imgSrc ? (
          <Image
            src={imgSrc}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-6xl opacity-20 group-hover:opacity-30 transition">₿</div>
          </div>
        )}
        {!product.inStock && (
          <div className="absolute top-3 right-3 bg-red-600 text-white text-xs px-2 py-1 rounded z-10">
            Sold Out
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-semibold text-lg group-hover:text-btc transition">
          {product.name}
        </h3>
        {product.colorLabel && (
          <span className="text-xs text-[#888] mt-0.5 block">{product.colorLabel}</span>
        )}
        <p className="text-[#a0a0a0] text-sm mt-1 line-clamp-2">
          {product.description}
        </p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-btc font-bold">${product.price}</span>
          <span className="text-xs text-[#666]">⚡ Lightning accepted</span>
        </div>
      </div>
    </Link>
  );
}
