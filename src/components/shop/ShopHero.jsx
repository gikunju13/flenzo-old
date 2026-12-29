import React from "react";
import Icon from "../ui/Icon.jsx";

export default function ShopHero({ heroImage, scrollToShop }) {
  return (
          <section className="hero shop-hero">
            <div className="hero-image" style={{ backgroundImage: `linear-gradient(90deg,rgba(0,0,0,.62),rgba(0,0,0,.08) 85%),url('${heroImage}')` }}></div>
            <div className="hero-copy">
              <p>FLENZO / THE COLLECTION</p>
              <h1>FIND YOUR<br />NEXT MOVE.</h1>
              <button className="dark-btn" onClick={scrollToShop}>SHOP THE COLLECTION <Icon name="arrow" size={17} /></button>
            </div>
          </section>
  );
}
