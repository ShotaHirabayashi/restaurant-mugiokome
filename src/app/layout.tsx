import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { store } from "@/data/store";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${store.name} | ${store.address}の${store.category}`,
    template: `%s | ${store.name}`,
  },
  description: store.description,
  keywords: [
    store.name,
    "前橋市",
    "レストラン",
    "ランチ",
    "ディナー",
    "石倉町",
    "群馬",
    "定食",
    "うどん",
  ],
  openGraph: {
    title: `${store.name} | ${store.address}の${store.category}`,
    description: store.description,
    locale: "ja_JP",
    type: "website",
    siteName: store.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${store.name} | ${store.address}の${store.category}`,
    description: store.description,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: store.name,
    description: store.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: "石倉町３丁目６−２４",
      addressLocality: "前橋市",
      addressRegion: "群馬県",
      postalCode: "371-0841",
      addressCountry: "JP",
    },
    telephone: store.phone,
    geo: {
      "@type": "GeoCoordinates",
      latitude: store.lat,
      longitude: store.lng,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: store.rating,
      reviewCount: store.reviewCount,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday", "Wednesday", "Friday", "Saturday", "Sunday"],
        opens: "11:00",
        closes: "15:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday", "Wednesday", "Friday", "Saturday", "Sunday"],
        opens: "18:00",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Thursday"],
        opens: "11:00",
        closes: "15:00",
      },
    ],
    servesCuisine: "日本料理",
    priceRange: "¥1,000〜¥2,000",
    url: "/",
  };

  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex flex-col min-h-screen font-sans antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
