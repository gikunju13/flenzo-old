import React from "react";
import Icon from "../ui/Icon.jsx";

export default function Header({ cartCount, onOpenMenu, onHome, onToggleSearch, onOpenCart }) {
  return (
    <header className="header">
      <button className="icon-btn menu-btn" onClick={onOpenMenu} aria-label="Open menu"><Icon name="menu" /></button>
      <button className="brand" onClick={onHome} aria-label="Flenzo Culture home">
        flen<span>z</span>o <b>culture</b>
      </button>
      <div className="header-actions">
        <button className="icon-btn desktop-only" onClick={onToggleSearch} aria-label="Search"><Icon name="search" /></button>
        <button className="icon-btn" onClick={onOpenCart} aria-label="Open cart">
          <Icon name="bag" /><span className="count">{cartCount}</span>
        </button>
      </div>
    </header>
  );
}
