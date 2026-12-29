import { supabase } from "../../../lib/supabase.js";

// Returns [productResult, categoryResult]. Errors are reported inside each result.
export function fetchPublicCatalogue() {
  return Promise.all([
    supabase.from("products").select("*").eq("active", true).order("created_at", { ascending: false }),
    supabase.from("categories").select("id, name, active").eq("active", true).order("sort_order"),
  ]);
}
