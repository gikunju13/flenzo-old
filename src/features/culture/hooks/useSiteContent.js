import { useEffect, useState } from "react";
import { supabase, supabaseConfigured } from "../../../lib/supabase.js";

export default function useSiteContent() {
  // Stories: "loading" shows nothing yet, "ready" shows exactly what Supabase returned
  // (even if that is nothing), "fallback" (request failed or Supabase unavailable) shows built-in stories.
  const [storyRows, setStoryRows] = useState([]);
  const [storyState, setStoryState] = useState(supabaseConfigured ? "loading" : "fallback");
  const [homeRows, setHomeRows] = useState({});

  // Stories and homepage text. Independent of the shop: if this fails, the
  // built-in copy stays in place and the shop is unaffected.
  useEffect(() => {
    if (!supabaseConfigured) return undefined;

    let cancelled = false;

    async function loadSiteContent() {
      const [storyResult, homepageResult] = await Promise.all([
        supabase
          .from("stories")
          .select("id, type, title, label, text, image_url, sort_order")
          .eq("published", true)
          .order("sort_order", { ascending: true }),
        supabase.from("homepage_sections").select("section_key, content"),
      ]);

      if (cancelled) return;

      if (storyResult.error) {
        console.error("Could not load stories:", storyResult.error);
        setStoryState("fallback");
      } else {
        setStoryRows(storyResult.data || []);
        setStoryState("ready");
      }

      if (homepageResult.error) {
        console.error("Could not load homepage content:", homepageResult.error);
      } else {
        setHomeRows(Object.fromEntries((homepageResult.data || []).map((row) => [row.section_key, row.content])));
      }
    }

    loadSiteContent().catch((error) => {
      console.error("Could not load site content:", error);
      if (!cancelled) setStoryState("fallback");
    });

    return () => { cancelled = true; };
  }, []);

  return { storyRows, storyState, homeRows };
}
