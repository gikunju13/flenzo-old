import React from "react";
import Home from "../../views/Home.jsx";
import CultureStack from "../../features/culture/CultureStack.jsx";

export const metadata = {
  description: "A coastal lifestyle and culture brand from Diani, Kenya. Move, play, create, protect.",
  alternates: { canonical: "/" },
};

export default function Page() {
  return (
    <>
      <Home />
      <CultureStack />
    </>
  );
}
