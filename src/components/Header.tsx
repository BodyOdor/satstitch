"use client";

import Link from "next/link";
import { useState } from "react";
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-[#222]">
      <div className="max-w-6xl mx-auto px-6 py-2 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <img src="/satstitch-logo.svg" alt="SatStitch" style={{ height: '100px', width: 'auto', transform: 'translateY(-24px)' }} />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/shop" className="text-[#a0a0a0] hover:text-white transition">
            Shop
          </Link>
          <Link href="/about" className="text-[#a0a0a0] hover:text-white transition">
            About
          </Link>
          <Link
            href="/shop"
            className="px-5 py-2 bg-btc text-black font-semibold rounded-lg hover:opacity-90 transition"
          >
            Pay in Sats ⚡
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-[#a0a0a0]"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-4 bg-[#0a0a0a]/95">
          <Link href="/shop" className="text-[#a0a0a0] hover:text-white transition" onClick={() => setMenuOpen(false)}>
            Shop
          </Link>
          <Link href="/about" className="text-[#a0a0a0] hover:text-white transition" onClick={() => setMenuOpen(false)}>
            About
          </Link>
        </div>
      )}
    </header>
  );
}
