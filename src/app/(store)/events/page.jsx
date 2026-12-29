import React from "react";
import Events from "../../../views/Events.jsx";

export const metadata = {
  title: "Events",
  description: "Flenzo Culture events: movement, creativity and community on Kenya's South Coast.",
  alternates: { canonical: "/events" },
};

export default function Page() {
  return <Events />;
}
