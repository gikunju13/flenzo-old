export function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function productSlug(product) {
  if (!product) return "";
  if (product.slug) return String(product.slug);
  const base = slugify(product.name || "product");
  const id = product.id != null ? String(product.id) : "";
  return id ? `${base}-${id}` : base;
}
