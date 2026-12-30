import { resolveImageSrc } from "../../../lib/productImages.js";
import { IMAGE_PLACEHOLDER } from "../../../components/ui/imagePlaceholder.js";

export function mapPublicCatalogue(productRows, categoryRows) {
  const categoryNames = new Map(
    (categoryRows || []).map(item => [item.id, item.name])
  );

  const publishedProducts = (productRows || []).map(item => {
    const gallery = Array.isArray(item.images) ? item.images : [];
    const images = gallery.map(entry => {
      const src = resolveImageSrc(typeof entry === "string" ? entry : entry?.src);
      return src ? {
        src,
        label: typeof entry === "object" && entry?.label
          ? String(entry.label) : "Product photo"
      } : null;
    }).filter(Boolean);

    if (!images.length) {
      const fallbackSrc = resolveImageSrc(item.image_url);
      if (fallbackSrc) images.push({ src: fallbackSrc, label: "Product photo" });
    }

    if (!images.length) {
      images.push({ src: IMAGE_PLACEHOLDER, label: "Product photo" });
    }

    const price = Number(item.price) || 0;
    const oldPrice = item.old_price == null ? null : Number(item.old_price);

    return {
      id: item.id,
      name: item.name || "Unnamed product",
      category: categoryNames.get(item.category_id) || "Uncategorised",
      price,
      oldPrice,
      rating: null,
      legacyId: item.legacy_id ?? null,
      colors: Array.isArray(item.colors) && item.colors.length ? item.colors : ["Default"],
      sizes: Array.isArray(item.sizes) && item.sizes.length ? item.sizes : ["One Size"],
      images,
      tag: oldPrice && oldPrice > price
        ? `-${Math.round((oldPrice - price) / oldPrice * 100)}%`
        : ""
    };
  });

  const names = [...new Set([
    ...(categoryRows || []).map(item => item.name),
    ...publishedProducts.map(item => item.category)
  ].filter(Boolean))];

  return { products: publishedProducts, categories: ["All", ...names] };
}
