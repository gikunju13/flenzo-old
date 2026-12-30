"use client";

import React from "react";
import Link from "next/link";
import { track } from "@vercel/analytics";

export default function Footer({ whatsappUrl }) {
  return (
    <footer>
      <div className="footer-brand">flen<span>z</span>o <b>culture</b></div>
      <div className="footer-location">DIANI • KENYA'S SOUTH COAST</div>
      <div className="footer-links">
        <Link href="/shop">Shop</Link>
        <Link href="/culture">The Culture</Link>
        <Link href="/culture#community">Community</Link>
        <Link href="/culture#impact">Impact</Link>
        <a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => track("whatsapp_click", { location: "footer" })}>WhatsApp</a>
        <a href="https://www.instagram.com/flenzoculture" target="_blank" rel="noreferrer" onClick={() => track("social_click", { network: "instagram", location: "footer" })}>Instagram</a>
        <a href="/admin">Admin Login</a>
      </div>
      <p>© 2026 Flenzo Culture. Built for the culture.</p>
    </footer>
  );
}
