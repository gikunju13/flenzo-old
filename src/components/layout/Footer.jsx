import React from "react";
import Link from "next/link";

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
        <a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a>
        <a href="/admin">Admin Login</a>
      </div>
      <p>© 2026 Flenzo Culture. Built for the culture.</p>
    </footer>
  );
}
