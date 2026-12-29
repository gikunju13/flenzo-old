import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Events from "./pages/Events.jsx";
import Journal from "./pages/Journal.jsx";
import Culture from "./pages/Culture.jsx";
import Home from "./pages/Home.jsx";
import heroImage from "./flenzo-assets/hero/hero-img.jpeg"
import { fallbackProducts, fallbackCategories } from "./data/products.js";
import { cultureStories, communityStories, oceanImage } from "./data/stories.js";
import AnnouncementBar from "./components/layout/AnnouncementBar.jsx";
import Header from "./components/layout/Header.jsx";
import SearchBar from "./components/layout/SearchBar.jsx";
import SideMenu from "./components/layout/SideMenu.jsx";
import Footer from "./components/layout/Footer.jsx";
import WhatsAppButton from "./components/layout/WhatsAppButton.jsx";
import MobileNav from "./components/layout/MobileNav.jsx";
import AccountModal from "./components/layout/AccountModal.jsx";
import SafeImage from "./components/ui/SafeImage.jsx";
import CultureSection from "./components/culture/CultureSection.jsx";
import CommunitySection from "./components/culture/CommunitySection.jsx";
import ImpactSection from "./components/culture/ImpactSection.jsx";
import useNewsletterForm from "./features/newsletter/hooks/useNewsletterForm.js";
import NewsletterSection from "./features/newsletter/components/NewsletterSection.jsx";
import useWishlist from "./features/shop/hooks/useWishlist.js";
import useCart from "./features/shop/hooks/useCart.js";
import useCatalogueSync from "./features/shop/hooks/useCatalogueSync.js";
import usePublicCatalogue from "./features/shop/hooks/usePublicCatalogue.js";
import useSiteContent from "./features/culture/hooks/useSiteContent.js";
import { buildWhatsAppMessage } from "./features/shop/utils/whatsappMessage.js";
import { resolveHomeContent, mapStoryRows } from "./services/siteContent.js";
import ProductModal from "./components/shop/ProductModal.jsx";
import CartDrawer from "./components/shop/CartDrawer.jsx";
import Shop from "./pages/Shop.jsx";
import CheckoutModal from "./components/shop/CheckoutModal.jsx";


// Replace these placeholder images with the client's actual South Coast photos.
// const cultureStories = [
//   {
//     id: "culture-1",
//     label: "THE CULTURE",
//     title: "ROOTED ON THE SOUTH COAST",
//     text: "A visual story of the people, places and outfits that shape Flenzo. Replace this copy with the client's own explanation of what each look represents.",
//     image: "flenzo/culture/south-coast-roots.jpeg"
//     // image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200&q=85",
//   },
//   {
//     id: "culture-2",
//     label: "DIANI / KENYA",
//     title: "DRESSED IN PLACE",
//     text: "Clothing can carry a sense of place. Add the client's exact story here, including the meaning behind the outfit and the photograph.",
//     image: "flenzo/culture/dressed-in-place.jpeg"
//     // image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
//   },
//   {
//     id: "culture-3",
//     label: "MOVEMENT",
//     title: "MOVE WITH IT",
//     text: "Flenzo lives around movement, creativity and community. Replace this placeholder with the client's own words.",
//     image: "flenzo/culture/movement.jpeg"
//     // image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1200&q=85",
//   },
// ];

// // Replace these images with the client's actual activity photographs.
// const communityStories = [
//   {
//     id: "skate-ocean",
//     label: "SKATE 4 THE OCEAN",
//     title: "MOVE TOGETHER.",
//     text: "A community story connecting skateboarding, people and movement with awareness and connection to the ocean. Add the client's exact story, dates and details here later.",
//     image: "/flenzo/community/skateForTheOcean.jpeg"
//     // image: "https://images.unsplash.com/photo-1520045892732-304bc3ac5d8e?auto=format&fit=crop&w=1200&q=85",
//   },
//   {
//     id: "altinha",
//     label: "CUP OF ALTINHA",
//     title: "PLAY. PASS. CONNECT.",
//     text: "Altinha is a social beach activity built around keeping a ball in the air through controlled passes and movement. This space can tell the story of Flenzo's own Cup of Altinha activity without adding unverified event claims.",
//     image: "flenzo/community/cup-of-Altinha.jpeg"
//     // image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1200&q=85",
//   },
//   {
//     id: "beach-cleanups",
//     label: "COMMUNITY BEACH CLEANUPS",
//     title: "OUR COAST, OUR RESPONSIBILITY.",
//     text: "Plastic waste can collect along beaches. Community cleanups bring people together to remove plastic waste and care for the coastline. Add the client's own cleanup stories and verified numbers later.",
//     image: "flenzo/community/beach-cleanup.jpeg"
//     // image: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=1200&q=85",
//   },
//   {
//     id: "coastal-heritage",
//     label: "KENYA SOUTH COASTAL HERITAGE",
//     title: "OUR COAST, OUR RESPONSIBILITY.",
//     text: "Plastic waste can collect along beaches. Community cleanups bring people together to remove plastic waste and care for the coastline. Add the client's own cleanup stories and verified numbers later.",
//     image: "flenzo/community/beach-cleanup.jpeg"
//   },

// ];







// Ocean image placeholder. Replace with a real Flenzo ocean photograph later.

// const heroImage = "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1800&q=88";
// const oceanImage = "/flenzo/impact/impact-img.jpeg";


const WHATSAPP_NUMBER = "254743405833";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;



function App() {
  const navigate = useNavigate();
  const { pathname, hash } = useLocation();
  // Loading hooks come first so their effects keep running before the save and reconcile effects.
  const { products, categories, loadState } = usePublicCatalogue();
  const { storyRows, storyState, homeRows } = useSiteContent();
  const [category, setCategory] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  // Keep this order: wishlist saves, then cart saves, then saved items are reconciled.
  const { wishlist, setWishlist, toggleWishlist } = useWishlist();
  const { cart, setCart, cartNotice, setCartNotice, cartCount, cartTotal, addItem, updateQty, removeCartItem } = useCart();
  useCatalogueSync({ loadState, products, cart, setCart, setCartNotice, wishlist, setWishlist });
  const [selected, setSelected] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const newsletter = useNewsletterForm();

  useEffect(() => {
    if (pathname === "/" && !hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (!hash) return;
    const id = hash.slice(1);
    const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    scroll();
    const timer = window.setTimeout(scroll, 100);
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  const filtered = useMemo(() => {
    return products.filter((product) =>
      (category === "All" || product.category === category) &&
      product.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [products, category, query]);

  const home = resolveHomeContent(homeRows);
  const shownCultureStories =
    storyState === "fallback" ? cultureStories : storyState === "ready" ? mapStoryRows(storyRows, "culture") : [];
  const shownCommunityStories =
    storyState === "fallback" ? communityStories : storyState === "ready" ? mapStoryRows(storyRows, "community") : [];
  const storiesEmpty = storyState === "ready";

  const shopNotice =
    loadState === "unavailable" ? { title: "Store temporarily unavailable.", text: "Please try again shortly." } :
    loadState === "error" ? { title: "We couldn't load the shop right now.", text: "Please check your connection and try again shortly." } :
    loadState === "loading" ? { title: "Loading products...", text: "" } :
    products.length === 0 ? { title: "No products available right now.", text: "New pieces are on the way. Please check back soon." } :
    null;

  function addToCart(product, size, color, quantity) {
    addItem(product, size, color, quantity);
    setSelected(null);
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
    const message = encodeURIComponent(buildWhatsAppMessage(cart, cartTotal, customerName, customerPhone));
    window.open(`${WHATSAPP_URL}?text=${message}`, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="app">
      <AnnouncementBar />

      <Header
        cartCount={cartCount}
        onOpenMenu={() => setMenuOpen(true)}
        onHome={() => { setCategory("All"); setMenuOpen(false); navigate("/"); }}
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

      <main>
        {pathname === "/events" ? <Events /> : pathname === "/journal" ? <Journal /> : pathname === "/shop" ? (
          <Shop
            heroImage={heroImage}
            scrollToShop={scrollToShop}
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
        ) : (
          <>
        {pathname === "/culture" ? (
          <Culture />
        ) : (
          <Home navigate={navigate} />
        )}

        {pathname !== "/shop" && (<>
        <CultureSection
          content={home.culture}
          stories={shownCultureStories}
          storiesEmpty={storiesEmpty}
          onScroll={scrollTo}
        />

        <CommunitySection
          content={home.community}
          stories={shownCommunityStories}
          storiesEmpty={storiesEmpty}
          onScroll={scrollTo}
        />

        <ImpactSection content={home.impact} image={oceanImage} />

        <NewsletterSection {...newsletter} />
          </>)}
        </>)}
      </main>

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
  );
}

export default App;
