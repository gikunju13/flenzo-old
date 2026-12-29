"use client";

import dynamic from "next/dynamic";

const AdminApp = dynamic(() => import("../../AdminApp.jsx"), {
  ssr: false,
  loading: () => <div style={{ padding: 24, fontFamily: "sans-serif" }}>Loading admin...</div>,
});

export default AdminApp;
