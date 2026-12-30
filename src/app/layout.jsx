import React from "react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import "../App.css";
import { SITE_URL } from "./site.js";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Flenzo Culture | Streetwear, Skate & Coastal Lifestyle", template: "%s | Flenzo Culture" },
  description: "Flenzo Culture is a coastal streetwear and lifestyle brand from Diani, Kenya. Shop the collection, discover the culture, and join the movement.",
  alternates: { canonical: "/" },
  openGraph: {
    siteName: "Flenzo Culture",
    title: "Flenzo Culture | Streetwear, Skate & Coastal Lifestyle",
    description: "Coastal streetwear and lifestyle from Diani, Kenya. Move, play, create, protect.",
    url: SITE_URL,
    type: "website",
    locale: "en_KE",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Flenzo Culture - coastal streetwear in Diani, Kenya" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Flenzo Culture | Streetwear, Skate & Coastal Lifestyle",
    description: "Coastal streetwear and lifestyle from Diani, Kenya. Move, play, create, protect.",
    images: ["/og.jpg"],
  },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${spaceGrotesk.variable}`}>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
