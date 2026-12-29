import React from "react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "../App.css";
import { SITE_URL } from "./site.js";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Flenzo Culture | Streetwear & Skate", template: "%s | Flenzo Culture" },
  description: "Flenzo Culture streetwear and skateboarding.",
  openGraph: {
    siteName: "Flenzo Culture",
    type: "website",
    images: ["/flenzo/culture/dressed-in-place.jpeg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
