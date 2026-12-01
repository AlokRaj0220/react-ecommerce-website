import React from "react";
import ReactDOM from "react-dom/client";
import { WishlistPage } from "./WishlistPage";

const rootElement = document.getElementById("react-wishlist");

if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <WishlistPage />
    </React.StrictMode>
  );
}
