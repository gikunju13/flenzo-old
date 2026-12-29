import React from "react";
import Journal from "../../../views/Journal.jsx";

export const metadata = {
  title: "Journal",
  description: "Stories on coastal life, sport, creativity and community.",
  alternates: { canonical: "/journal" },
};

export default function Page() {
  return <Journal />;
}
