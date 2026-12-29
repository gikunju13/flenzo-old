import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import AdminApp from "./AdminApp.jsx";
import NotFound from "./pages/NotFound.jsx";
import "./App.css";

function Storefront() {
  return <App />;
}

function Root() {
  if (window.location.pathname.startsWith("/admin")) {
    return <AdminApp />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Storefront />} />
        <Route path="/shop" element={<Storefront />} />
        <Route path="/culture" element={<Storefront />} />
        <Route path="/events" element={<Storefront />} />
        <Route path="/journal" element={<Storefront />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")).render(<Root />);
