import { SITE_URL } from "./site.js";
import { getPublicProducts } from "../features/shop/services/catalogueServer.js";
import { productSlug } from "../features/shop/utils/slug.js";

// Rebuild the sitemap periodically so product changes appear without a redeploy.
export const revalidate = 3600;

const STATIC_PAGES = [
  { path: "/", priority: 1 },
  { path: "/shop", priority: 0.8 },
  { path: "/culture", priority: 0.8 },
  { path: "/events", priority: 0.8 },
  { path: "/journal", priority: 0.8 },
];

// Rejects blank, non-HTTPS, cross-origin, whitespace or XML-unsafe URLs before
// Next.js serialises <loc> (Next.js does not XML-escape sitemap <loc> values).
function toSitemapEntry(path, priority) {
  if (typeof path !== "string" || !path.startsWith("/")) return null;
  if (/[\s<>"'&?#]/.test(path)) return null;

  let parsed;
  try {
    parsed = new URL(path, SITE_URL);
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:" || parsed.origin !== SITE_URL) return null;
  if (parsed.pathname !== path) return null;

  return {
    url: `${parsed.origin}${path === "/" ? "" : path}`,
    changeFrequency: "weekly",
    priority,
  };
}

export default async function sitemap() {
  const entries = [];
  const seen = new Set();

  function add(path, priority) {
    const entry = toSitemapEntry(path, priority);
    if (!entry || seen.has(entry.url)) return;
    seen.add(entry.url);
    entries.push(entry);
  }

  for (const page of STATIC_PAGES) add(page.path, page.priority);

  try {
    const products = await getPublicProducts({ allowFallback: false });
    for (const product of products) {
      const slug = productSlug(product);
      if (!slug) continue;
      add(`/shop/${slug}`, 0.7);
    }
  } catch (error) {
    console.error("Could not include products in sitemap:", error);
  }

  return entries;
}
