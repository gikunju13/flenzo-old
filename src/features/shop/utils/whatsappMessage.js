export function buildWhatsAppMessage(cart, cartTotal, customerName = "", customerPhone = "") {
  const lines = [
    "Hi Flenzo Culture 👋",
    "",
    "I'd like to place an order:",
    ...cart.map((item) =>
      `• ${item.name} x${item.qty} | Size: ${item.size} | Color: ${item.color} | KSH ${(item.price * item.qty).toLocaleString()}`
    ),
    "",
    `Subtotal: KSH ${cartTotal.toLocaleString()}`,
    customerName ? `Name: ${customerName}` : "",
    customerPhone ? `Phone: ${customerPhone}` : "",
    "",
    "Please confirm availability and delivery details. Thank you!",
  ].filter(Boolean);

  return lines.join("\n");
}
