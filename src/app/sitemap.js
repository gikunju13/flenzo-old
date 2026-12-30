import { SITE_URL } from "./site.js";
import { getPublicProducts } from "../features/shop/services/catalogueServer.js";
import { productSlug } from "../features/shop/utils/slug.js";

export default async function sitemap() {
  const staticRoutes = ["", "/shop", "/culture", "/events", "/journal"].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: path === "" ? "weekly" : "weekly",
    priority: path === "" ? 1 : 0.8,
  }));

  let productRoutes = [];
  try {
    const products = await getPublicProducts();
    productRoutes = products.map((product) => ({
      url: `${SITE_URL}/shop/${productSlug(product)}`,
      changeFrequency: "weekly",
      priority: 0.7,
    }));
  } catch {
    productRoutes = [];
  }

  return [...staticRoutes, ...productRoutes];
}
