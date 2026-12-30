"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { track } from "@vercel/analytics";
import AnnouncementBar from "../../components/layout/AnnouncementBar.jsx";
import Header from "../../components/layout/Header.jsx";
import SearchBar from "../../components/layout/SearchBar.jsx";
import SideMenu from "../../components/layout/SideMenu.jsx";
import Footer from "../../components/layout/Footer.jsx";
import WhatsAppButton from "../../components/layout/WhatsAppButton.jsx";
import MobileNav from "../../components/layout/MobileNav.jsx";
import AccountModal from "../../components/layout/AccountModal.jsx";
import useWishlist from "../../features/shop/hooks/useWishlist.js";
import useCart from "../../features/shop/hooks/useCart.js";
import useCatalogueSync from "../../features/shop/hooks/useCatalogueSync.js";
import usePublicCatalogue from "../../features/shop/hooks/usePublicCatalogue.js";
import { buildWhatsAppMessage } from "../../features/shop/utils/whatsappMessage.js";
import ProductModal from "../../components/shop/ProductModal.jsx";
import CartDrawer from "../../components/shop/CartDrawer.jsx";
import CheckoutModal from "../../components/shop/CheckoutModal.jsx";

const WHATSAPP_NUMBER = "254743405833";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

const StoreContext = createContext(null);
export const useStore = () => useContext(StoreContext);

export default function StoreShell({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const navigate = (href) => router.push(href);
  // Loading hooks come first so their effects keep running before the save and reconcile effects.
  const { products, categories, loadState } = usePublicCatalogue();
  const [category, setCategory] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  // Keep this order: wishlist saves, then cart saves, then saved items are reconciled.
  const { wishlist, setWishlist, toggleWishlist, wishlistLoaded } = useWishlist();
  const { cart, setCart, cartNotice, setCartNotice, cartCount, cartTotal, addItem, updateQty, removeCartItem, cartLoaded } = useCart();
  useCatalogueSync({ ready: cartLoaded && wishlistLoaded, loadState, products, cart, setCart, setCartNotice, wishlist, setWishlist });
  const [selected, setSelected] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);


  const filtered = useMemo(() => {
    return products.filter((product) =>
      (category === "All" || product.category === category) &&
      product.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [products, category, query]);

  const shopNotice =
    loadState === "unavailable" ? { title: "Store temporarily unavailable.", text: "Please try again shortly." } :
    loadState === "error" ? { title: "We couldn't load the shop right now.", text: "Please check your connection and try again shortly." } :
    loadState === "loading" ? { title: "Loading products...", text: "" } :
    products.length === 0 ? { title: "No products available right now.", text: "New pieces are on the way. Please check back soon." } :
    null;

  function addToCart(product, size, color, quantity) {
    addItem(product, size, color, quantity);
    track("add_to_cart", {
      product: product.name,
      category: product.category,
      price: product.price,
      quantity,
      size,
      color,
      source: "product_modal",
    });
    setSelected(null);
    setCartOpen(true);
  }

  function addToCartDirect(product, size, color, quantity) {
    addItem(product, size, color, quantity);
    setCartOpen(true);
  }

  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }

  function scrollToShop() {
    setMenuOpen(false);
    if (pathname !== "/shop") {
      navigate("/shop");
      return;
    }
    scrollTo("shop");
  }

  function selectCategory(value) {
    setCategory(value);
    scrollToShop();
  }

  function goToShop() {
    setCategory("All");
    setMenuOpen(false);
    if (pathname !== "/shop") {
      navigate("/shop");
      return;
    }
    scrollTo("shop");
  }

  function openWhatsAppOrder(customerName = "", customerPhone = "") {
    track("begin_checkout_whatsapp", {
      items: cart.reduce((sum, item) => sum + (item.qty || 0), 0),
      value: cartTotal,
      currency: "KES",
    });
    const message = encodeURIComponent(buildWhatsAppMessage(cart, cartTotal, customerName, customerPhone));
    window.open(`${WHATSAPP_URL}?text=${message}`, "_blank", "noopener,noreferrer");
  }

  const store = {
    scrollToShop, scrollTo, loadState, products, categories, category, selectCategory,
    shopNotice, filtered, wishlist, setSelected, toggleWishlist, addToCartDirect,
  };

  return (
    <StoreContext.Provider value={store}>
    <div className="app">
      <AnnouncementBar />

      <Header
        cartCount={cartCount}
        onOpenMenu={() => setMenuOpen(true)}
        onHome={() => { setCategory("All"); setMenuOpen(false); navigate("/"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
        onToggleSearch={() => setSearchOpen((value) => !value)}
        onOpenCart={() => setCartOpen(true)}
      />

      {searchOpen && (
        <SearchBar
          query={query}
          onQueryChange={setQuery}
          onClose={() => { setQuery(""); setSearchOpen(false); }}
        />
      )}

      {menuOpen && (
        <SideMenu
          navigate={navigate}
          onClose={() => setMenuOpen(false)}
          onShop={scrollToShop}
          onOpenAccount={() => setAccountOpen(true)}
        />
      )}

      <main>{children}</main>

      <Footer whatsappUrl={WHATSAPP_URL} />

      <WhatsAppButton whatsappUrl={WHATSAPP_URL} />

      <MobileNav
        cartCount={cartCount}
        onShop={scrollToShop}
        onWishlist={goToShop}
        onOpenCart={() => setCartOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
      />

      {selected && <ProductModal product={selected} onClose={() => setSelected(null)} onAdd={addToCart} />}
      {cartOpen && (
        <CartDrawer
          cart={cart}
          total={cartTotal}
          notice={cartNotice}
          onClose={() => { setCartOpen(false); setCartNotice(""); }}
          onQty={updateQty}
          onRemove={removeCartItem}
          onCheckout={() => { setCartOpen(false); setCheckoutOpen(true); }}
        />
      )}
      {checkoutOpen && (
        <CheckoutModal
          cart={cart}
          total={cartTotal}
          onClose={() => setCheckoutOpen(false)}
          onWhatsApp={openWhatsAppOrder}
        />
      )}
      {accountOpen && (
        <AccountModal onClose={() => setAccountOpen(false)} />
      )}
    </div>
    </StoreContext.Provider>
  );
}
