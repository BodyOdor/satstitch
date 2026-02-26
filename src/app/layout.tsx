import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SatStitch — Premium Bitcoin Apparel",
  description:
    "Minimal, high-quality Bitcoin merchandise. Pay with sats. Shirts, hats, hoodies, and gold lapel pins — crafted for Bitcoiners, by Bitcoiners.",
  keywords: [
    "bitcoin",
    "merchandise",
    "bitcoin clothing",
    "lightning network",
    "bitcoin apparel",
    "sats",
    "bitcoin shirt",
    "bitcoin hat",
    "bitcoin hoodie",
    "bitcoin pin",
    "satstitch",
  ],
  openGraph: {
    title: "SatStitch — Premium Bitcoin Apparel",
    description:
      "Minimal, high-quality Bitcoin merchandise. Pay with sats.",
    url: "https://satstitch.io",
    siteName: "SatStitch",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SatStitch — Premium Bitcoin Apparel",
    description:
      "Minimal, high-quality Bitcoin merchandise. Pay with sats.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/xub3joc.css" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
