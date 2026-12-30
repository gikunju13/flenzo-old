import React from "react";
import Events from "../../../views/Events.jsx";
import { SITE_URL } from "../../site.js";

export const metadata = {
  title: "Events",
  description: "Flenzo Culture events: movement, creativity and community on Kenya's South Coast.",
  alternates: { canonical: "/events" },
  openGraph: { url: `${SITE_URL}/events` },
};

export default function Page() {
  return <Events />;
}
