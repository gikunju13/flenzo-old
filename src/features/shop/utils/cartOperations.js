// Pure cart maths: each function returns a new value and leaves its input untouched.

export function addCartItem(items, product, size, color, quantity) {
  const existing = items.find((item) => item.id === product.id && item.size === size && item.color === color);
  if (existing) {
    return items.map((item) => item === existing ? { ...item, qty: item.qty + quantity } : item);
  }

  return [
    ...items,
    {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0].src,
      size,
      color,
      qty: quantity,
    },
  ];
}

export function changeCartQty(items, index, delta) {
  return items.map((item, i) =>
    i !== index ? item : { ...item, qty: Math.max(1, item.qty + delta) }
  );
}

export function removeCartLine(items, index) {
  return items.filter((_, i) => i !== index);
}

export function countCartItems(items) {
  return items.reduce((sum, item) => sum + item.qty, 0);
}

export function totalCartPrice(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}
