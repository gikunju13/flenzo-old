import { useEffect, useState } from "react";
import { readStoredList, writeStoredList, sanitizeWishlist } from "../utils/storedLists.js";

export default function useWishlist() {
  const [wishlist, setWishlist] = useState(() => sanitizeWishlist(readStoredList("flenzo-wishlist")));

  useEffect(() => { writeStoredList("flenzo-wishlist", wishlist); }, [wishlist]);

  function toggleWishlist(id) {
    setWishlist((items) => items.includes(id) ? items.filter((x) => x !== id) : [...items, id]);
  }

  return { wishlist, setWishlist, toggleWishlist };
}
