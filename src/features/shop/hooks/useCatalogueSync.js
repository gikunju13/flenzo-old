import { useEffect } from "react";
import { reconcileSavedItems } from "../utils/reconcileSavedItems.js";

export default function useCatalogueSync({ ready, loadState, products, cart, setCart, setCartNotice, wishlist, setWishlist }) {
  // Once the live catalogue has loaded, bring saved carts and wishlists in line with it:
  // old hardcoded ids are mapped through legacy_id, prices and names are refreshed, and
  // items that are no longer available are removed. Nothing is changed if loading failed.
  useEffect(() => {
    if (!ready || loadState !== "ready") return;

    const next = reconcileSavedItems(products, cart, wishlist);

    if (JSON.stringify(next.cart) !== JSON.stringify(cart)) setCart(next.cart);
    if (next.removed > 0) setCartNotice("Some items in your cart are no longer available and were removed.");
    if (JSON.stringify(next.wishlist) !== JSON.stringify(wishlist)) setWishlist(next.wishlist);
  }, [ready, loadState, products]);
}
