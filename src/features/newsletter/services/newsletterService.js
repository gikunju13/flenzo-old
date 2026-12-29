import { supabase } from "../../../lib/supabase.js";

// Resolves to Supabase's { error } result. A duplicate email has error code 23505.
export function insertSubscriber(email) {
  return supabase
    .from("newsletter_subscribers")
    .insert([{ email, consent: true }]);
}
