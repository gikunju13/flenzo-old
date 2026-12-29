import React from "react";

export default function WhatsAppButton({ whatsappUrl }) {
  return (
    <a className="whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">
      <span className="wa-icon">◉</span> CLICK TO WHATSAPP
    </a>
  );
}
