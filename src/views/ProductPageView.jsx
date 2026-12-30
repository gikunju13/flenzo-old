"use client";

import React, { useState } from "react";
import Link from "next/link";
import Icon from "../components/ui/Icon.jsx";
import SafeImage from "../components/ui/SafeImage.jsx";
import { useStore } from "../features/store/StoreShell.jsx";
import { productSlug } from "../features/shop/utils/slug.js";
import { track } from "@vercel/analytics";

export default function ProductPageView({ product }) {
  const { addToCartDirect } = useStore();
  const [size, setSize] = useState(product.sizes?.[0] || "One size");
  const [color, setColor] = useState(product.colors?.[0] || "Default");
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const currentImage = product.images?.[activeImage] || product.images?.[0];
  const price = Number(product.price || 0);

  function handleAddToCart() {
    track("add_to_cart", {
      product: product.name,
      category: product.category,
      price,
      quantity: qty,
      size,
      color,
      source: "product_page",
    });
    addToCartDirect(product, size, color, qty);
  }

  function handleWhatsApp() {
    const text = encodeURIComponent(
      `Hi Flenzo Culture 👋\n\nI'd like to order:\n• ${product.name} x${qty} | Size: ${size} | Color: ${color} | KSH ${(price * qty).toLocaleString()}\n\nPlease confirm availability and delivery in Kenya. Thank you!`
    );
    track("whatsapp_click", { location: "product_page", product: product.name, value: price * qty, currency: "KES" });
    window.open(`https://wa.me/254743405833?text=${text}`, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="fl-page">
      <section className="fl-page-section product-page">
        <Link href="/shop" className="fl-event-back-inline">&larr; Back to shop</Link>
        <div className="product-page-grid">
          <div className="product-page-gallery">
            <div className="product-page-image">
              {currentImage?.src ? (
                <SafeImage src={currentImage.src} alt={`${product.name}${currentImage.label ? ` ${currentImage.label}` : ""}`} fill sizes="(max-width: 900px) 100vw, 55vw" priority />
              ) : null}
            </div>
            {product.images?.length > 1 && (
              <div className="image-thumbnails" aria-label="Product photos">
                {product.images.map((image, index) => (
                  <button
                    key={`${image.src}-${index}`}
                    className={activeImage === index ? "active" : ""}
                    onClick={() => setActiveImage(index)}
                    aria-label={`View ${image.label || `photo ${index + 1}`}`}
                  >
                    <SafeImage src={image.src} alt="" width={120} height={150} sizes="64px" />
                    <span>{image.label || `Photo ${index + 1}`}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="product-page-details">
            <p className="eyebrow">FLENZO CULTURE / DIANI, KENYA</p>
            <h1 className="product-page-title">{product.name}</h1>
            <div className="modal-price">
              {product.oldPrice != null && <del>KSH {Number(product.oldPrice).toLocaleString()}</del>} KSH {price.toLocaleString()}
            </div>
            <p className="product-page-copy">
              Coastal streetwear made for movement. Order on WhatsApp for fast confirmation and delivery across Kenya.
            </p>

            {Array.isArray(product.colors) && product.colors.length > 0 && (
              <>
                <label>Color</label>
                <div className="choices">{product.colors.map((value) => <button key={value} className={color === value ? "chosen" : ""} onClick={() => setColor(value)}>{value}</button>)}</div>
              </>
            )}

            {Array.isArray(product.sizes) && product.sizes.length > 0 && (
              <>
                <label>Size</label>
                <div className="choices">{product.sizes.map((value) => <button key={value} className={size === value ? "chosen" : ""} onClick={() => setSize(value)}>{value}</button>)}</div>
              </>
            )}

            <div className="qty-row">
              <span>Quantity</span>
              <div>
                <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity"><Icon name="minus" size={16} /></button>
                <b>{qty}</b>
                <button onClick={() => setQty(qty + 1)} aria-label="Increase quantity"><Icon name="plus" size={16} /></button>
              </div>
            </div>

            <button className="dark-btn full" onClick={handleAddToCart}>
              ADD TO CART • KSH {(price * qty).toLocaleString()}
            </button>
            <button className="product-page-whatsapp" onClick={handleWhatsApp}>
              ORDER THIS ON WHATSAPP <Icon name="arrow" size={16} />
            </button>

            <div className="product-page-trust">
              <span>📍 Diani, Kenya</span>
              <span>🚚 Delivery across Kenya</span>
              <span>💬 Order confirmed on WhatsApp</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
