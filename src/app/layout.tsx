import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";
import { DbProvider } from "../lib/dbProvider";
import { CartProvider } from "../lib/cartProvider";

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic"],
  weight: ["300", "400", "500", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "مطعم العائلات | أكلات مصرية وشاورما وفلافل في القاهرة",
  description: "أكلات مصرية وشاورما وفلافل بطعم تحبه العائلة. الطعم المصري الأصيل... على أصوله في قلب القاهرة. خدمة توصيل سريعة وجلسات عائلية ممتازة.",
  keywords: ["مطعم العائلات", "أكل مصري", "شاورما", "فلافل", "فول", "كبدة جريل", "سجق جريل", "مطاعم المنيل", "مطاعم القاهرة"],
  authors: [{ name: "مطعم العائلات" }],
  openGraph: {
    title: "مطعم العائلات | الطعم المصري الأصيل على أصوله",
    description: "أكلات مصرية وشاورما وفلافل بطعم تحبه العائلة. تصفح منيو الأطباق المميزة واطلب عبر واتساب مباشرة.",
    type: "website",
    locale: "ar_EG",
    siteName: "مطعم العائلات",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${tajawal.variable}`}>
      <head>
        {/* Restaurant Structured Data (JSON-LD) for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              "name": "مطعم العائلات",
              "image": "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=1200&q=80",
              "priceRange": "$$",
              "servesCuisine": "Egyptian, Falafel, Shawarma",
              "telephone": "02 25327037",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "14 سمير سيد أحمد، المنيل الغربي، قسم مصر القديمة",
                "addressLocality": "القاهرة",
                "addressRegion": "محافظة القاهرة",
                "addressCountry": "EG"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "30.0163",
                "longitude": "31.2267"
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday"
                ],
                "opens": "00:00",
                "closes": "23:59"
              }
            })
          }}
        />
      </head>
      <body className="bg-brand-bg text-brand-dark min-h-screen flex flex-col antialiased">
        <DbProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </DbProvider>
      </body>
    </html>
  );
}
