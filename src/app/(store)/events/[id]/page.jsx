import React from "react";
import EventDetail from "../../../../views/EventDetail.jsx";

export const metadata = {
  title: "Event Details",
  description: "Flenzo Culture event details: movement, creativity and community on Kenya's South Coast.",
};

export default async function Page({ params }) {
  const { id } = await params;
  return <EventDetail id={id} />;
}
