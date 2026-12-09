import type { Metadata, Viewport } from "next";
import { Abril_Fatface, Libre_Franklin } from "next/font/google";
import "./globals.css";
import { BRAND, HOURS } from "@/lib/data";

// Retro editorial pairing: a 70s fat-face for headlines, a classic newspaper sans for text.
const lilita = Abril_Fatface({ weight: "400", subsets: ["latin"], variable: "--font-lilita", display: "swap" });
const dm = Libre_Franklin({ subsets: ["latin"], variable: "--font-dm", display: "swap" });

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Abbas' Smoothies | Legendary Smoozies in Downtown London, ON",
  description:
    "Fifty fifty smoothies, thick shakes and loaded croffles on Richmond St, downtown London, Ontario. Open late, my friend. A Shelby's Shawarma brother company.",
  openGraph: {
    title: "Abbas' Smoothies | Za best in za west",
    description: "Legendary smoozies, thick shakes and croffles. Open late on Richmond St, London ON.",
    type: "website",
    locale: "en_CA",
  },
  // Private demo: keep it out of search engines until the owner approves.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#F4F1EA",
  width: "device-width",
  initialScale: 1,
};

function hhmm(min: number) {
  const m = min % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: BRAND.name,
  description: "Smoothies, shakes and croffles in downtown London, Ontario.",
  servesCuisine: ["Smoothies", "Milkshakes", "Desserts"],
  email: BRAND.email,
  sameAs: [BRAND.instagram],
  parentOrganization: { "@type": "Organization", name: "Shelby's Shawarma", url: BRAND.shelbys },
  address: {
    "@type": "PostalAddress",
    streetAddress: BRAND.address.street,
    addressLocality: BRAND.address.city,
    addressRegion: BRAND.address.region,
    postalCode: BRAND.address.postal,
    addressCountry: BRAND.address.country,
  },
  openingHoursSpecification: HOURS.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: `https://schema.org/${h.day}`,
    opens: hhmm(h.open),
    closes: hhmm(h.close),
  })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-CA" className={`${lilita.variable} ${dm.variable} antialiased`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
