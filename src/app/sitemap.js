import { SITE_URL } from "./site.js";

export default function sitemap() {
  return ["", "/shop", "/culture", "/events", "/journal"].map((path) => ({ url: `${SITE_URL}${path}` }));
}
