"use client";

import React from "react";
import { track } from "@vercel/analytics";

export default function WhatsAppButton({ whatsappUrl }) {
  return (
    <a
      className="whatsapp"
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      onClick={() => track("whatsapp_click", { location: "floating_button" })}
    >
      <span className="wa-icon">◉</span> ORDER ON WHATSAPP
    </a>
  );
}
