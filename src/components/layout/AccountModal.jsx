import React from "react";
import Icon from "../ui/Icon.jsx";

export default function AccountModal({ onClose }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="account-modal" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close account"><Icon name="x" /></button>
        <Icon name="user" size={34} />
        <h2>My Account</h2>
        <p>Account login can be connected later. For this front-end version, your cart and wishlist are saved on this device.</p>
        <button className="dark-btn full" onClick={onClose}>CONTINUE SHOPPING</button>
      </div>
    </div>
  );
}
