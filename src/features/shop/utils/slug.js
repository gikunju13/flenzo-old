// URL-safe slug helpers shared by the storefront, product pages and sitemap.
export function slugify(value) {
  return String(value ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Accepts UUIDs and numeric/legacy IDs, rejects missing or placeholder values.
function cleanIdentifier(value) {
  if (typeof value !== "string" && typeof value !== "number") return "";
  const text = String(value).trim().toLowerCase();
  if (!text || text === "undefined" || text === "null") return "";
  return text.replace(/[^a-z0-9-]+/g, "").replace(/^-+|-+$/g, "");
}

// Returns "" for products without a valid identifier so callers can skip them
// instead of emitting unstable or duplicate sitemap/product URLs.
export function productSlug(product) {
  if (!product || typeof product !== "object") return "";
  const id = cleanIdentifier(product.id);
  if (!id) return "";

  // Sanitise any explicit slug so whitespace, XML-unsafe characters or
  // unescaped ampersands can never enter a <loc> element.
  const preferred = slugify(product.slug);
  if (preferred) return preferred;
  const base = slugify(product.name) || "product";
  return `${base}-${id}`;
}
