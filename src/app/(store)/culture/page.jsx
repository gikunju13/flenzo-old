import React from "react";
import Culture from "../../../views/Culture.jsx";
import CultureStack from "../../../features/culture/CultureStack.jsx";
import { SITE_URL } from "../../site.js";

export const metadata = {
  title: "Culture & Community",
  description: "Sport, creativity, community and the coast on Kenya's South Coast.",
  alternates: { canonical: "/culture" },
  openGraph: { url: `${SITE_URL}/culture` },
};

export default function Page() {
  return (
    <>
      <Culture />
      <CultureStack />
    </>
  );
}
