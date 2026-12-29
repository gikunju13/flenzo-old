import React from "react";
import AdminLoader from "./AdminLoader.jsx";

export const metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function Page() {
  return <AdminLoader />;
}
