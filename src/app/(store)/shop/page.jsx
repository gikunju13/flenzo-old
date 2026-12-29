import React from "react";
import ShopView from "../../../views/ShopView.jsx";

export const metadata = {
  title: "Shop",
  description: "Shop the Flenzo Culture streetwear and skate collection.",
  alternates: { canonical: "/shop" },
};

export default function Page() {
  return <ShopView />;
}
