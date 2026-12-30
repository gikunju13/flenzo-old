import React from "react";
import Link from "next/link";
import Icon from "../ui/Icon.jsx";
import SafeImage from "../ui/SafeImage.jsx";
import { productSlug } from "../../features/shop/utils/slug.js";

export default function ProductCatalogue({
  loadState,
  products,
  categories,
  category,
  selectCategory,
  shopNotice,
  filtered,
  wishlist,
  setSelected,
  toggleWishlist,
}) {
  return (
    <>
      {loadState === "ready" && products.length > 0 && (
          <section className="category-strip">
            {categories.map((value) => (
              <button key={value} className={category === value ? "active" : ""} onClick={() => selectCategory(value)}>{value}</button>
            ))}
          </section>
        )}

        <section className="section" id="shop">
          <div className="section-heading">
            <span></span><h2>{category === "All" ? "Flenzo Culture" : category}</h2><span></span>
          </div>

          {shopNotice && (
            <div className="empty store-unavailable" role="status">
              <h3>{shopNotice.title}</h3>
              {shopNotice.text && <p>{shopNotice.text}</p>}
            </div>
          )}

          <div className="product-grid">
            {filtered.map((product) => {
              const slug = productSlug(product);
              return (
              <article className="product-card" key={product.id}>
                <Link href={`/shop/${slug}`} className="product-link" aria-label={`View ${product.name}`}>
                  <div className={`product-image-wrap product-${product.id}`}>
                    <SafeImage src={product.images[0].src} alt={`${product.name} ${product.images[0].label || ""}`} width={800} height={1000} sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 25vw" />
                    {product.tag && <span className="sale">{product.tag}</span>}
                    <button
                      className={`wish ${wishlist.includes(product.id) ? "liked" : ""}`}
                      onClick={(event) => { event.preventDefault(); event.stopPropagation(); toggleWishlist(product.id); }}
                      aria-label="Toggle wishlist"
                    >
                      <Icon name="heart" size={21} />
                    </button>
                  </div>
                </Link>
                <div className="product-info">
                  <div className="brand-line"><span>Flenzo Culture</span>{product.rating != null && <span className="rating">{product.rating} <b>★</b></span>}</div>
                  <h3><Link href={`/shop/${slug}`} className="product-link">{product.name}</Link></h3>
                  <div className="price">{product.oldPrice != null && <del>KSH {product.oldPrice.toLocaleString()}</del>}<strong>KSH {product.price.toLocaleString()}</strong></div>
                  <button className="select-btn" onClick={() => setSelected(product)}>QUICK ADD <Icon name="arrow" size={15} /></button>
                </div>
              </article>
            );})}
          </div>
        </section>

    </>
  );
}
