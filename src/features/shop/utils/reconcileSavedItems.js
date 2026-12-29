// Matches saved cart lines and wishlist ids against the live catalogue.
// Old hardcoded ids are mapped through legacyId.
export function reconcileSavedItems(products, cart, wishlist) {
  const byId = new Map(products.map((product) => [String(product.id), product]));
  const byLegacyId = new Map(
    products.filter((product) => product.legacyId != null).map((product) => [String(product.legacyId), product])
  );
  const findProduct = (id) => byId.get(String(id)) || byLegacyId.get(String(id)) || null;

  const nextCart = [];
  let removed = 0;

  for (const item of cart) {
    const product = findProduct(item.id);
    if (!product || !product.sizes.includes(item.size) || !product.colors.includes(item.color)) {
      removed += 1;
      continue;
    }
    nextCart.push({ ...item, id: product.id, name: product.name, price: product.price, image: product.images[0].src });
  }

  const nextWishlist = [...new Set(wishlist.map(findProduct).filter(Boolean).map((product) => product.id))];

  return { cart: nextCart, wishlist: nextWishlist, removed };
}
