import React from "react";
import Icon from "../ui/Icon.jsx";

export default function MobileNav({ cartCount, onShop, onWishlist, onOpenCart, onOpenAccount }) {
  return (
    <nav className="mobile-nav">
      <button onClick={onShop}><Icon name="bag" /><span>Shop</span></button>
      <button onClick={onWishlist}><Icon name="heart" /><span>Wishlist</span></button>
      <button onClick={onOpenCart}><Icon name="bag" /><span>Cart</span>{cartCount > 0 && <b>{cartCount}</b>}</button>
      <button onClick={onOpenAccount}><Icon name="user" /><span>My account</span></button>
    </nav>
  );
}
