import { useEffect, useState } from "react";
import { readStoredList, writeStoredList, sanitizeWishlist } from "../utils/storedLists.js";

export default function useWishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [wishlistLoaded, setLoaded] = useState(false);

  useEffect(() => {
    setWishlist(sanitizeWishlist(readStoredList("flenzo-wishlist")));
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (wishlistLoaded) writeStoredList("flenzo-wishlist", wishlist);
  }, [wishlistLoaded, wishlist]);

  function toggleWishlist(id) {
    setWishlist((items) => items.includes(id) ? items.filter((x) => x !== id) : [...items, id]);
  }

  return { wishlist, wishlistLoaded, setWishlist, toggleWishlist };
}
