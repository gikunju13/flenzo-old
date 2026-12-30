import React from "react";
import Home from "../../views/Home.jsx";
import CultureStack from "../../features/culture/CultureStack.jsx";
import { SITE_URL } from "../site.js";

export const metadata = {
  title: "Coastal Streetwear & Skate from Diani, Kenya",
  description: "Flenzo Culture is a coastal streetwear and lifestyle brand from Diani, Kenya. Shop graphic tees, discover the culture, and join the movement.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Flenzo Culture | Coastal Streetwear & Skate from Diani, Kenya",
    description: "Shop coastal streetwear, discover the culture, and join the movement in Diani, Kenya.",
    url: SITE_URL,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Flenzo Culture" }],
  },
};

export default function Page() {
  return (
    <>
      <Home />
      <CultureStack />
    </>
  );
}
