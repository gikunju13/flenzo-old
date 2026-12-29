"use client";

import React from "react";
import Shop from "./Shop.jsx";
import { useStore } from "../features/store/StoreShell.jsx";
import heroImage from "../flenzo-assets/hero/hero-img.jpeg";

export default function ShopView() {
  return <Shop {...useStore()} heroImage={heroImage.src} />;
}
