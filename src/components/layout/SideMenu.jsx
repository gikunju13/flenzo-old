import React from "react";
import Icon from "../ui/Icon.jsx";

export default function SideMenu({ navigate, onClose, onShop, onOpenAccount }) {
  return (
    <div className="overlay" onClick={onClose}>
      <aside className="side-menu" onClick={(event) => event.stopPropagation()}>
        <div className="side-top">
          <strong>FLENZO CULTURE</strong>
          <button className="icon-btn" onClick={onClose} aria-label="Close menu"><Icon name="x" /></button>
        </div>
        <nav>
          <button onClick={() => { onClose(); navigate("/"); window.scrollTo(0, 0); }}>HOME</button>
          <button onClick={onShop}>SHOP</button>
          <button onClick={() => { onClose(); navigate("/culture"); window.scrollTo(0, 0); }}>THE CULTURE</button>
          <button onClick={() => { onClose(); navigate("/events"); window.scrollTo(0, 0); }}>EVENTS</button>
          <button onClick={() => { onClose(); navigate("/journal"); window.scrollTo(0, 0); }}>JOURNAL</button>
          <button onClick={() => { onClose(); onOpenAccount(); }}>MY ACCOUNT</button>
        </nav>
        <div className="menu-skate">
          <small>DIANI • SOUTH COAST</small>
          <h3>MOVE WITH THE CULTURE.</h3>
          <p>Streetwear, skateboarding, community and a connection to the coast.</p>
        </div>
      </aside>
    </div>
  );
}
