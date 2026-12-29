import { useEffect, useState } from "react";
import { supabaseConfigured } from "../../../lib/supabase.js";
import { fetchPublicCatalogue } from "../services/catalogueService.js";
import { mapPublicCatalogue } from "../utils/catalogue.js";

export default function usePublicCatalogue() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(["All"]);
  const [loadState, setLoadState] = useState(supabaseConfigured ? "loading" : "unavailable");

  useEffect(() => {
    if (!supabaseConfigured) return undefined;

    let cancelled = false;

    async function loadPublicProducts() {
      const [productResult, categoryResult] = await fetchPublicCatalogue();

      if (cancelled) return;

      if (productResult.error || categoryResult.error) {
        console.error("Could not load shop data:", productResult.error || categoryResult.error);
        setLoadState("error");
        return;
      }

      const catalogue = mapPublicCatalogue(productResult.data, categoryResult.data);

      setProducts(catalogue.products);
      setCategories(catalogue.categories);
      setLoadState("ready");
    }

    loadPublicProducts().catch(error => {
      console.error("Could not load public products:", error);
      if (!cancelled) setLoadState("error");
    });

    return () => { cancelled = true; };
  }, []);

  return { products, categories, loadState };
}
