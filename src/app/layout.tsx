import type { Metadata } from "next";
import { Playfair_Display, Bebas_Neue, Inter } from "next/font/google";
import { Analytics } from '@vercel/analytics/next';
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lake George Fat BBQ Shack & Breakfast Diner | Colorado's Hidden Gem",
  description: "Authentic slow-smoked Texas-style BBQ & hearty country breakfasts in Lake George, CO. Massive portions, legendary Pitmaster sandwiches, and roadside charm on US-24.",
  keywords: [
    "Lake George BBQ",
    "Best BBQ in Lake George",
    "Colorado BBQ Restaurant",
    "Breakfast Diner Lake George",
    "Smoked Brisket Colorado",
    "Pulled Pork Lake George",
    "BBQ Near Highway 24",
    "Family Restaurant Lake George",
    "Road Trip BBQ Colorado",
    "Breakfast Near Lake George",
    "Best Ribs Colorado",
    "Burnt Ends Colorado",
    "Pitmaster Sandwich",
    "Drive Through BBQ Colorado"
  ],
  openGraph: {
    title: "Lake George Fat BBQ Shack & Breakfast Diner",
    description: "Authentic slow-smoked Texas-style BBQ and legendary country breakfasts in Colorado. Worth every mile!",
    url: "https://lakegeorgefatbbq.com",
    siteName: "Lake George Fat BBQ Shack & Breakfast Diner",
    images: [
      {
        url: "/images/hero_bbq_smoker.png",
        width: 1200,
        height: 630,
        alt: "Lake George Fat BBQ Shack & Breakfast Diner",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lake George Fat BBQ Shack & Breakfast Diner",
    description: "Authentic slow-smoked Texas-style BBQ & country breakfasts in Colorado. Worth every mile!",
    images: ["/images/hero_bbq_smoker.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured Data for Local Restaurant SEO
  const restaurantSchema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Lake George Fat BBQ Shack & Breakfast Diner",
    "image": "https://lakegeorgefatbbq.com/images/hero_bbq_smoker.png",
    "@id": "https://lakegeorgefatbbq.com",
    "url": "https://lakegeorgefatbbq.com",
    "telephone": "+14026398310",
    "priceRange": "$$",
    "menu": "https://lakegeorgefatbbq.com#menu",
    "servesCuisine": ["Barbecue", "American", "Breakfast"],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "38255 US-24",
      "addressLocality": "Lake George",
      "addressRegion": "CO",
      "postalCode": "80827",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 38.9806,
      "longitude": -105.3533
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "07:00",
        "closes": "20:00"
      }
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.6",
      "reviewCount": "550"
    }
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${bebasNeue.variable} ${inter.variable} h-full scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
        />
      </head>
      <body className="min-h-full bg-charcoal text-cream font-inter antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
