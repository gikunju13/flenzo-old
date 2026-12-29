import React from "react";
import ShopHero from "../components/shop/ShopHero.jsx";
import ProductCatalogue from "../components/shop/ProductCatalogue.jsx";

export default function Shop({
  heroImage,
  scrollToShop,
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
      <ShopHero heroImage={heroImage} scrollToShop={scrollToShop} />
      <ProductCatalogue
        loadState={loadState}
        products={products}
        categories={categories}
        category={category}
        selectCategory={selectCategory}
        shopNotice={shopNotice}
        filtered={filtered}
        wishlist={wishlist}
        setSelected={setSelected}
        toggleWishlist={toggleWishlist}
      />
    </>
  );
}
