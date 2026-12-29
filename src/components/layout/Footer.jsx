import React from "react";
import { Link } from "react-router-dom";

export default function Footer({ whatsappUrl }) {
  return (
    <footer>
      <div className="footer-brand">flen<span>z</span>o <b>culture</b></div>
      <div className="footer-location">DIANI • KENYA'S SOUTH COAST</div>
      <div className="footer-links">
        <Link to="/shop">Shop</Link>
        <Link to="/culture">The Culture</Link>
        <Link to="/culture#community">Community</Link>
        <Link to="/culture#impact">Impact</Link>
        <a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a>
        <a href="/admin">Admin Login</a>
      </div>
      <p>© 2026 Flenzo Culture. Built for the culture.</p>
    </footer>
  );
}
