import React, { Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import NotFound from "./pages/NotFound.jsx";
import "./App.css";

const AdminApp = lazy(() => import("./AdminApp.jsx"));

function Storefront() {
  return <App />;
}

function Root() {
  if (window.location.pathname.startsWith("/admin")) {
    return (
      <Suspense fallback={<div style={{ padding: 24, fontFamily: "sans-serif" }}>Loading admin...</div>}>
        <AdminApp />
      </Suspense>
    );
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
