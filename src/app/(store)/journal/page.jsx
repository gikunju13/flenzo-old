import React from "react";
import Journal from "../../../views/Journal.jsx";
import { SITE_URL } from "../../site.js";

export const metadata = {
  title: "Journal",
  description: "Stories on coastal life, sport, creativity and community.",
  alternates: { canonical: "/journal" },
  openGraph: { url: `${SITE_URL}/journal` },
};

export default function Page() {
  return <Journal />;
}
