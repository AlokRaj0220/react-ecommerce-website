import React from "react";
import ReactDOM from "react-dom/client";
import { ProductPage } from "./ProductPage";

const root = ReactDOM.createRoot(
  document.getElementById("react-products")
);

root.render(
  <React.StrictMode>
    <ProductPage />
  </React.StrictMode>
);