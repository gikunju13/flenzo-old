export function readStoredList(key) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeStoredList(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage blocked or full: the cart and wishlist keep working for this visit.
  }
}

export function sanitizeWishlist(items) {
  return items.filter((id) => typeof id === "string" || typeof id === "number");
}

export function sanitizeCart(items) {
  return items.filter((item) =>
    item && typeof item === "object" &&
    (typeof item.id === "string" || typeof item.id === "number") &&
    typeof item.name === "string" &&
    Number.isFinite(item.price) && item.price >= 0 &&
    Number.isInteger(item.qty) && item.qty >= 1 &&
    typeof item.size === "string" &&
    typeof item.color === "string" &&
    typeof item.image === "string"
  );
}
