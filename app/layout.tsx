import type { Metadata, Viewport } from "next";
import { Gentium_Book_Plus, Inter } from "next/font/google";
import "./globals.css";

/* Both families come from the resort's current website. */
const gentium = Gentium_Book_Plus({ subsets: ["latin"], weight: "400", variable: "--serif", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--sans", display: "swap" });

/* Vercel supplies its own production address; NEXT_PUBLIC_SITE_URL overrides it for a custom domain. */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (vercelHost ? `https://${vercelHost}` : "http://localhost:3344");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Ayodya Resort Bali | Five-star beachfront resort in Nusa Dua",
  description:
    "Five-star family resort on Mengiat Beach, Nusa Dua: lagoon gardens, two pools, eight places to eat and drink, and a spa.",
  openGraph: { title: "Ayodya Resort Bali", description: "Kingdom of Hospitality. Nusa Dua, Bali.", type: "website" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#eef0ed",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${gentium.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
