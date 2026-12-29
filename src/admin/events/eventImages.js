import { supabase } from "../../lib/supabase.js";
import { MAX_IMAGE_BYTES, validateImageFile } from "../../lib/productImages.js";

const EVENT_FOLDER = "events";
const IMAGE_BUCKET = "flenzo-images";

function safeFileName(name) {
  return (
    String(name || "")
      .normalize("NFKD")
      .replace(/[^a-zA-Z0-9._-]+/g, "-")
      .replace(/^-+|-+$/g, "") || "event-image"
  );
}

export async function uploadEventImage(file) {
  const validationError = validateImageFile(file);
  if (validationError) throw new Error(validationError);
  if (file.size > MAX_IMAGE_BYTES) {
    throw new Error("Event images must be 5 MB or smaller.");
  }

  const randomPart = Math.random().toString(36).slice(2, 8);
  const path = `${EVENT_FOLDER}/${Date.now()}-${randomPart}-${safeFileName(file.name)}`;

  const { error } = await supabase.storage
    .from(IMAGE_BUCKET)
    .upload(path, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    });

  if (error) throw error;
  return path;
}

export async function removeEventImage(path) {
  if (!path || /^https?:\/\//i.test(path) || path.startsWith("/")) return;
  const cleaned = path.replace(/^\/+/, "");
  if (!cleaned.startsWith(`${EVENT_FOLDER}/`)) return;

  const { error } = await supabase.storage.from(IMAGE_BUCKET).remove([cleaned]);
  if (error) throw error;
}

export function eventImageUrl(imageUrl) {
  if (!imageUrl) return "";
  if (/^https?:\/\//i.test(imageUrl) || imageUrl.startsWith("/")) return imageUrl;
  const cleaned = imageUrl.replace(/^\/+/, "");
  if (!supabase) return "";
  return supabase.storage.from(IMAGE_BUCKET).getPublicUrl(cleaned).data.publicUrl;
}
