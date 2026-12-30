import React, { useEffect, useState } from "react";
import Icon from "../ui/Icon.jsx";
import SafeImage from "../ui/SafeImage.jsx";

export default function ProductModal({ product, onClose, onAdd }) {
  const [size, setSize] = useState(product.sizes[0]);
  const [color, setColor] = useState(product.colors[0]);
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setSize(product.sizes[0]);
    setColor(product.colors[0]);
    setQty(1);
    setActiveImage(0);
  }, [product]);

  const currentImage = product.images[activeImage] || product.images[0];

  return (
    <div className="overlay" onClick={onClose}>
      <div className="product-modal" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close product"><Icon name="x" /></button>

        <div className="modal-gallery">
          <div className="modal-image">
            <SafeImage src={currentImage.src} alt={`${product.name} ${currentImage.label}`} fill sizes="(max-width: 900px) 100vw, 55vw" priority />
          </div>
          {product.images.length > 1 && (
            <div className="image-thumbnails" aria-label="Product photos">
              {product.images.map((image, index) => (
                <button
                  key={`${image.src}-${index}`}
                  className={activeImage === index ? "active" : ""}
                  onClick={() => setActiveImage(index)}
                  aria-label={`View ${image.label} photo`}
                >
                  <SafeImage src={image.src} alt="" width={120} height={150} sizes="64px" />
                  <span>{image.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="modal-details">
          <p className="eyebrow">FLENZO CULTURE</p>
          <h2>{product.name}</h2>
          {product.rating != null && <div className="modal-rating">{product.rating} ★</div>}
          <div className="modal-price">{product.oldPrice != null && <del>KSH {product.oldPrice.toLocaleString()}</del>} KSH {product.price.toLocaleString()}</div>

          <label>Color</label>
          <div className="choices">{product.colors.map((value) => <button className={color === value ? "chosen" : ""} key={value} onClick={() => setColor(value)}>{value}</button>)}</div>

          <label>Size</label>
          <div className="choices">{product.sizes.map((value) => <button className={size === value ? "chosen" : ""} key={value} onClick={() => setSize(value)}>{value}</button>)}</div>

          <div className="qty-row">
            <span>Quantity</span>
            <div>
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity"><Icon name="minus" size={16} /></button>
              <b>{qty}</b>
              <button onClick={() => setQty(qty + 1)} aria-label="Increase quantity"><Icon name="plus" size={16} /></button>
            </div>
          </div>

          <button className="dark-btn full" onClick={() => onAdd(product, size, color, qty)}>
            ADD TO CART • KSH {(product.price * qty).toLocaleString()}
          </button>
        </div>
      </div>
    </div>
  );
}
