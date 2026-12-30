import React from "react";
import ShopView from "../../../views/ShopView.jsx";
import { SITE_URL } from "../../site.js";

export const metadata = {
  title: "Shop Streetwear",
  description: "Shop Flenzo Culture streetwear from Diani, Kenya. Graphic tees and coastal lifestyle pieces. Order on WhatsApp with delivery across Kenya.",
  alternates: { canonical: "/shop" },
  openGraph: {
    title: "Shop Flenzo Culture Streetwear",
    description: "Coastal streetwear from Diani, Kenya. Order on WhatsApp, delivered across Kenya.",
    url: `${SITE_URL}/shop`,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Flenzo Culture shop" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shop Flenzo Culture Streetwear",
    description: "Coastal streetwear from Diani, Kenya. Order on WhatsApp, delivered across Kenya.",
    images: ["/og.jpg"],
  },
};

export default function Page() {
  return <ShopView />;
}
