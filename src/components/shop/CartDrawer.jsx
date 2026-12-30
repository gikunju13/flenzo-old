import Icon from "../ui/Icon.jsx";
import SafeImage from "../ui/SafeImage.jsx";

export default function CartDrawer({ cart, total, notice, onClose, onQty, onRemove, onCheckout }) {
  return (
    <div className="overlay" onClick={onClose}>
      <aside className="cart-drawer" onClick={(event) => event.stopPropagation()}>
        <div className="drawer-head"><h2>Your Cart</h2><button className="icon-btn" onClick={onClose} aria-label="Close cart"><Icon name="x" /></button></div>
        {notice && <div className="demo-notice" role="status">{notice}</div>}
        {cart.length === 0 ? (
          <div className="empty"><Icon name="bag" size={42} /><h3>Your cart is empty.</h3><p>Add something from the latest Flenzo drop.</p></div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item, index) => (
                <div className="cart-item" key={`${item.id}-${item.size}-${item.color}-${index}`}>
                  <SafeImage src={item.image} alt={item.name} width={160} height={200} sizes="80px" />
                  <div className="cart-meta">
                    <h4>{item.name}</h4>
                    <small>{item.color} / {item.size}</small>
                    <strong>KSH {item.price.toLocaleString()}</strong>
                    <div className="qty-row">
                      <div>
                        <button onClick={() => onQty(index, -1)} aria-label="Decrease quantity"><Icon name="minus" size={14} /></button>
                        <b>{item.qty}</b>
                        <button onClick={() => onQty(index, 1)} aria-label="Increase quantity"><Icon name="plus" size={14} /></button>
                      </div>
                      <button className="remove" onClick={() => onRemove(index)}>Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="checkout">
              <div><span>Subtotal</span><strong>KSH {total.toLocaleString()}</strong></div>
              <small>Checkout collects your details and lets you continue to WhatsApp. Real M-Pesa payment must be connected through a secure backend.</small>
              <button className="dark-btn full" onClick={onCheckout}>CHECKOUT</button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
