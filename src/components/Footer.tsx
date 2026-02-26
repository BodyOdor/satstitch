import Link from "next/link";
import StitchLogo from "./StitchLogo";

export default function Footer() {
  return (
    <footer className="border-t border-[#222] mt-24">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="mb-3">
            <StitchLogo size={22} />
          </div>
          <p className="text-[#a0a0a0] text-sm leading-relaxed">
            Premium Bitcoin apparel. Crafted for Bitcoiners, paid in sats.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-[#666]">
            Shop
          </h4>
          <div className="flex flex-col gap-2">
            <Link href="/shop?category=shirt" className="text-[#a0a0a0] hover:text-white text-sm transition">
              T-Shirts
            </Link>
            <Link href="/shop?category=hat" className="text-[#a0a0a0] hover:text-white text-sm transition">
              Hats
            </Link>
            <Link href="/shop?category=hoodie" className="text-[#a0a0a0] hover:text-white text-sm transition">
              Hoodies
            </Link>
            <Link href="/shop?category=pin" className="text-[#a0a0a0] hover:text-white text-sm transition">
              Pins
            </Link>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-[#666]">
            Connect
          </h4>
          <div className="flex flex-col gap-2">
            <a href="https://x.com/satstitch" target="_blank" rel="noopener" className="text-[#a0a0a0] hover:text-white text-sm transition">
              𝕏 (Twitter)
            </a>
            <a href="https://instagram.com/satstitch" target="_blank" rel="noopener" className="text-[#a0a0a0] hover:text-white text-sm transition">
              Instagram
            </a>
            <a href="#" className="text-[#a0a0a0] hover:text-white text-sm transition">
              Nostr
            </a>
            <Link href="/about" className="text-[#a0a0a0] hover:text-white text-sm transition">
              About
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-[#222] py-6 text-center text-[#666] text-xs">
        <p>© {new Date().getFullYear()} SatStitch. Bitcoin only. ⚡</p>
      </div>
    </footer>
  );
}
