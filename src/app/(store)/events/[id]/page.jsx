import React from "react";
import EventDetail from "../../../../views/EventDetail.jsx";
import { SITE_URL } from "../../../site.js";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function generateMetadata({ params }) {
  const { id } = await params;
  if (!UUID_PATTERN.test(String(id || ""))) {
    return { title: "Event not found", robots: { index: false, follow: false } };
  }
  return {
    title: "Event Details",
    description: "Flenzo Culture event details: movement, creativity and community on Kenya's South Coast.",
    alternates: { canonical: `/events/${id}` },
    openGraph: { url: `${SITE_URL}/events/${id}` },
  };
}

export default async function Page({ params }) {
  const { id } = await params;
  return <EventDetail id={id} />;
}
