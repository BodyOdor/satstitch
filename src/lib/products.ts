export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  priceSats?: number;
  category: "shirt" | "hat" | "hoodie" | "pin";
  images: string[];
  sizes?: string[];
  colors?: string[];
  colorLabel?: string;
  inStock: boolean;
  featured: boolean;
}

export const products: Product[] = [
  // ═══════════════════════════════════════
  // T-SHIRTS
  // ═══════════════════════════════════════
  {
    id: "btc-tee-black-on-black",
    name: "Bitcoin Logo Tee — Blackout",
    description:
      "Premium heavyweight tee with heat-pressed rubber Bitcoin logo. Black on black — subtle flex for those who know.",
    price: 50,
    category: "shirt",
    images: ["/images/products/btc-tee-black-on-black.webp"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black"],
    colorLabel: "Black on Black",
    inStock: true,
    featured: true,
  },
  {
    id: "btc-tee-white-on-black",
    name: "Bitcoin Logo Tee — White",
    description:
      "Premium heavyweight tee with heat-pressed rubber Bitcoin logo. Crisp white on black — clean and classic.",
    price: 50,
    category: "shirt",
    images: ["/images/products/btc-tee-white-on-black.webp"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black"],
    colorLabel: "White on Black",
    inStock: true,
    featured: false,
  },
  {
    id: "btc-tee-gold-on-black",
    name: "Bitcoin Logo Tee — Gold",
    description:
      "Premium heavyweight tee with heat-pressed rubber Bitcoin logo. Metallic gold on black — luxury meets Bitcoin.",
    price: 50,
    category: "shirt",
    images: ["/images/products/btc-tee-gold-on-black.webp"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black"],
    colorLabel: "Gold on Black",
    inStock: true,
    featured: false,
  },
  {
    id: "btc-tee-orange-on-black",
    name: "Bitcoin Logo Tee — Orange",
    description:
      "Premium heavyweight tee with heat-pressed rubber Bitcoin logo. Bitcoin orange on black — unmistakable.",
    price: 50,
    category: "shirt",
    images: ["/images/products/btc-tee-orange-on-black.webp"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black"],
    colorLabel: "Orange on Black",
    inStock: true,
    featured: false,
  },

  // ═══════════════════════════════════════
  // HATS
  // ═══════════════════════════════════════
  {
    id: "btc-hat-black-on-black",
    name: "Bitcoin Logo Hat — Blackout",
    description:
      "Structured cap with heat-pressed rubber Bitcoin logo. Black on black — stealth mode.",
    price: 40,
    category: "hat",
    images: ["/images/products/btc-hat-black-on-black.webp"],
    colors: ["Black"],
    colorLabel: "Black on Black",
    inStock: true,
    featured: true,
  },
  {
    id: "btc-hat-white-on-black",
    name: "Bitcoin Logo Hat — White",
    description:
      "Structured cap with heat-pressed rubber Bitcoin logo. White on black — sharp and clean.",
    price: 40,
    category: "hat",
    images: ["/images/products/btc-hat-white-on-black.webp"],
    colors: ["Black"],
    colorLabel: "White on Black",
    inStock: true,
    featured: false,
  },
  {
    id: "btc-hat-gold-on-black",
    name: "Bitcoin Logo Hat — Gold",
    description:
      "Structured cap with heat-pressed rubber Bitcoin logo. Gold on black — premium signal.",
    price: 40,
    category: "hat",
    images: ["/images/products/btc-hat-gold-on-black.webp"],
    colors: ["Black"],
    colorLabel: "Gold on Black",
    inStock: true,
    featured: false,
  },
  {
    id: "btc-hat-orange-on-black",
    name: "Bitcoin Logo Hat — Orange",
    description:
      "Structured cap with heat-pressed rubber Bitcoin logo. Bitcoin orange on black — rep the protocol.",
    price: 40,
    category: "hat",
    images: ["/images/products/btc-hat-orange-on-black.webp"],
    colors: ["Black"],
    colorLabel: "Orange on Black",
    inStock: true,
    featured: false,
  },

  // ═══════════════════════════════════════
  // HOODIES
  // ═══════════════════════════════════════
  {
    id: "btc-hoodie-black-on-black",
    name: "Bitcoin Logo Hoodie — Blackout",
    description:
      "Heavyweight hoodie with heat-pressed rubber Bitcoin logo. Black on black — cozy and understated.",
    price: 85,
    category: "hoodie",
    images: ["/images/products/btc-hoodie-black-on-black.webp"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black"],
    colorLabel: "Black on Black",
    inStock: true,
    featured: true,
  },
  {
    id: "btc-hoodie-white-on-black",
    name: "Bitcoin Logo Hoodie — White",
    description:
      "Heavyweight hoodie with heat-pressed rubber Bitcoin logo. White on black — bold and clean.",
    price: 85,
    category: "hoodie",
    images: ["/images/products/btc-hoodie-white-on-black.webp"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black"],
    colorLabel: "White on Black",
    inStock: true,
    featured: false,
  },
  {
    id: "btc-hoodie-gold-on-black",
    name: "Bitcoin Logo Hoodie — Gold",
    description:
      "Heavyweight hoodie with heat-pressed rubber Bitcoin logo. Gold on black — warm, luxe, Bitcoin.",
    price: 85,
    category: "hoodie",
    images: ["/images/products/btc-hoodie-gold-on-black.webp"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black"],
    colorLabel: "Gold on Black",
    inStock: true,
    featured: false,
  },
  {
    id: "btc-hoodie-orange-on-black",
    name: "Bitcoin Logo Hoodie — Orange",
    description:
      "Heavyweight hoodie with heat-pressed rubber Bitcoin logo. Bitcoin orange on black — the OG colorway.",
    price: 85,
    category: "hoodie",
    images: ["/images/products/btc-hoodie-orange-on-black.webp"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black"],
    colorLabel: "Orange on Black",
    inStock: true,
    featured: false,
  },

  // ═══════════════════════════════════════
  // PIN
  // ═══════════════════════════════════════
  {
    id: "btc-pin-gold",
    name: "Gold Bitcoin Lapel Pin",
    description:
      "Polished gold Bitcoin lapel pin. Subtle signal. Premium weight and finish.",
    price: 20,
    category: "pin",
    images: ["/images/products/btc-pin-gold.webp"],
    inStock: true,
    featured: true,
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductsByCategory(category: Product["category"]): Product[] {
  return products.filter((p) => p.category === category);
}
