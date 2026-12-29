import React from "react";

export default function Footer({ whatsappUrl }) {
  return (
    <footer>
      <div className="footer-brand">flen<span>z</span>o <b>culture</b></div>
      <div className="footer-location">DIANI • KENYA'S SOUTH COAST</div>
      <div className="footer-links">
        <a href="#shop">Shop</a>
        <a href="#culture">The Culture</a>
        <a href="#community">Community</a>
        <a href="#impact">Impact</a>
        <a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a>
        <a href="/admin">Admin Login</a>
      </div>
      <p>© 2026 Flenzo Culture. Built for the culture.</p>
    </footer>
  );
}
