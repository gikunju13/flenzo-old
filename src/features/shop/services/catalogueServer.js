import { createClient } from "@supabase/supabase-js";
import { fallbackProducts } from "../../../data/products.js";
import { mapPublicCatalogue } from "../utils/catalogue.js";
import { productSlug } from "../utils/slug.js";

function getServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  try {
    return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  } catch {
    return null;
  }
}

function hasValidIdentity(item) {
  if (!item || typeof item !== "object") return false;
  const id = String(item.id ?? "").trim().toLowerCase();
  return Boolean(id && id !== "undefined" && id !== "null" && String(item.name ?? "").trim());
}

function safeFallbackProducts() {
  return fallbackProducts.filter(hasValidIdentity);
}

// allowFallback: false is used by the sitemap so an upstream failure never
// publishes non-existent fallback product URLs as canonical sitemap entries.
export async function getPublicProducts({ allowFallback = true } = {}) {
  const supabase = getServerClient();
  if (!supabase) return allowFallback ? safeFallbackProducts() : [];

  const [productResult, categoryResult] = await Promise.all([
    supabase.from("products").select("*").eq("active", true).order("created_at", { ascending: false }),
    supabase.from("categories").select("id, name").eq("active", true),
  ]);

  if (productResult.error) {
    console.error("Could not load public products:", productResult.error);
    return allowFallback ? safeFallbackProducts() : [];
  }

  const rows = (Array.isArray(productResult.data) ? productResult.data : [])
    .filter((row) => row && row.active !== false && hasValidIdentity(row));

  if (rows.length === 0) return allowFallback ? safeFallbackProducts() : [];

  const { products } = mapPublicCatalogue(rows, categoryResult.data || []);
  return products.filter((product) => hasValidIdentity(product) && productSlug(product));
}

export async function getPublicProductBySlug(slug) {
  if (!slug || typeof slug !== "string") return null;
  const products = await getPublicProducts();
  return products.find((p) => productSlug(p) === slug) || null;
}
