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

export async function getPublicProducts() {
  const supabase = getServerClient();
  if (!supabase) return fallbackProducts;
  const [productResult, categoryResult] = await Promise.all([
    supabase.from("products").select("*").eq("active", true).order("created_at", { ascending: false }),
    supabase.from("categories").select("id, name").eq("active", true),
  ]);
  if (productResult.error || !Array.isArray(productResult.data) || productResult.data.length === 0) {
    return fallbackProducts;
  }
  return mapPublicCatalogue(productResult.data, categoryResult.data || []).products;
}

export async function getPublicProductBySlug(slug) {
  const products = await getPublicProducts();
  return products.find((p) => productSlug(p) === slug) || null;
}
