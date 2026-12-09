import type { Metadata, Viewport } from "next";
import { Anton, Instrument_Serif, JetBrains_Mono, Inter_Tight } from "next/font/google";
import "./globals.css";
import { BRAND, HOURS } from "@/lib/data";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const instrument = Instrument_Serif({ weight: "400", style: ["italic"], subsets: ["latin"], variable: "--font-instrument", display: "swap" });
const jet = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jet", display: "swap" });
const inter = Inter_Tight({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3200";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Abbas' Smoothies | Legendary Smoozies · Downtown London, ON",
  description:
    "Layered smoothies, thick shakes and loaded croffles, built in front of you on Richmond St, London, Ontario. Open till 2am Thu–Sat. A Shelby's Shawarma brother company.",
  openGraph: {
    title: "Abbas' Smoothies | Za Abbas Mix",
    description: "Four layers. One jar. Open late on Richmond St, London ON.",
    images: ["/media/img/mix-table.webp"],
    type: "website",
    locale: "en_CA",
  },
  icons: { icon: "/media/img/logo-badge.png" },
  // Private demo until the owner approves.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0b0908", width: "device-width", initialScale: 1 };

function hhmm(min: number) {
  const m = min % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: BRAND.name,
  image: `${SITE}/media/img/mix-table.webp`,
  logo: `${SITE}/media/img/logo-badge.png`,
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
    <html lang="en-CA" className={`${anton.variable} ${instrument.variable} ${jet.variable} ${inter.variable} antialiased`}>
      <head>
        <link rel="preload" as="image" href="/media/seq/mix/m/001.webp" media="(max-width: 767px)" fetchPriority="high" />
        <link rel="preload" as="image" href="/media/seq/mix/d/001.webp" media="(min-width: 768px)" fetchPriority="high" />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        <div className="grain" aria-hidden />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
