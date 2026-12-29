import { useEffect, useState } from "react";
import { readStoredList, writeStoredList, sanitizeCart } from "../utils/storedLists.js";
import { addCartItem, changeCartQty, removeCartLine, countCartItems, totalCartPrice } from "../utils/cartOperations.js";

export default function useCart() {
  const [cart, setCart] = useState(() => sanitizeCart(readStoredList("flenzo-cart")));
  const [cartNotice, setCartNotice] = useState("");

  useEffect(() => { writeStoredList("flenzo-cart", cart); }, [cart]);

  function addItem(product, size = product.sizes[0], color = product.colors[0], quantity = 1) {
    setCart((items) => addCartItem(items, product, size, color, quantity));
  }

  function updateQty(index, delta) {
    setCart((items) => changeCartQty(items, index, delta));
  }

  function removeCartItem(index) {
    setCart((items) => removeCartLine(items, index));
  }

  return {
    cart, setCart, cartNotice, setCartNotice,
    cartCount: countCartItems(cart),
    cartTotal: totalCartPrice(cart),
    addItem, updateQty, removeCartItem,
  };
}
