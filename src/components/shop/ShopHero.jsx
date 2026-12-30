import React from "react";
import Image from "next/image";
import Icon from "../ui/Icon.jsx";

export default function ShopHero({ heroImage, scrollToShop }) {
  return (
          <section className="hero shop-hero">
            <div className="hero-image">
              <Image src={heroImage} alt="Flenzo collection" fill priority sizes="100vw" style={{ objectFit: "cover", objectPosition: "center 35%" }} />
              <div className="hero-image-overlay" aria-hidden="true" />
            </div>
            <div className="hero-copy">
              <p>FLENZO / THE COLLECTION</p>
              <h1>FIND YOUR<br />NEXT MOVE.</h1>
              <button className="dark-btn" onClick={scrollToShop}>SHOP THE COLLECTION <Icon name="arrow" size={17} /></button>
            </div>
          </section>
  );
}
