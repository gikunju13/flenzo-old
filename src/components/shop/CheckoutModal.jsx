import React, { useState } from "react";
import Icon from "../ui/Icon.jsx";

export default function CheckoutModal({ cart, total, onClose, onWhatsApp }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [method, setMethod] = useState("whatsapp");
  const [demoMessage, setDemoMessage] = useState("");

  function submit(event) {
    event.preventDefault();

    if (method === "whatsapp") {
      onWhatsApp(name, phone);
      return;
    }

    setDemoMessage("M-Pesa is prepared as a checkout option, but no real payment was made. A secure backend/Daraja integration must be connected before accepting live payments.");
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div className="checkout-modal" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close checkout"><Icon name="x" /></button>
        <div className="checkout-head">
          <p className="eyebrow">FLENZO CHECKOUT</p>
          <h2>READY TO ORDER?</h2>
          <p>Enter your details, then continue through WhatsApp. M-Pesa below is a frontend DEMO until a secure payment backend is connected.</p>
        </div>

        <div className="checkout-summary">
          {cart.map((item, index) => (
            <div key={`${item.id}-${index}`}><span>{item.name} × {item.qty}</span><strong>KSH {(item.price * item.qty).toLocaleString()}</strong></div>
          ))}
          <div className="summary-total"><span>Subtotal</span><strong>KSH {total.toLocaleString()}</strong></div>
        </div>

        <form onSubmit={submit}>
          <label>Name<input value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" required /></label>
          <label>Phone number<input value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="07xx xxx xxx" inputMode="tel" required /></label>

          <label>Order method</label>
          <div className="payment-choices">
            <button type="button" className={method === "whatsapp" ? "chosen" : ""} onClick={() => setMethod("whatsapp")}>WhatsApp Order</button>
            <button type="button" className={method === "mpesa" ? "chosen" : ""} onClick={() => { setMethod("mpesa"); setDemoMessage(""); }}>M-Pesa <span>DEMO</span></button>
          </div>

          {method === "mpesa" && <div className="demo-notice">DEMO ONLY • No payment is processed here. Live M-Pesa requires a secure backend and payment callback.</div>}
          {demoMessage && <div className="demo-notice">{demoMessage}</div>}

          <button className="dark-btn full" type="submit">
            {method === "whatsapp" ? "CONTINUE TO WHATSAPP" : "M-PESA PAYMENT • DEMO"}
          </button>
        </form>
      </div>
    </div>
  );
}
