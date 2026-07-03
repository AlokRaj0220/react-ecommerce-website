import React from "react";
import ReactDOM from "react-dom/client";
import ShoppingPlanner from "./ShoppingPlanner";


const root = ReactDOM.createRoot(
  document.getElementById("react-shoppingPlanner")
);

root.render(
  <React.StrictMode>
    < ShoppingPlanner />
  </React.StrictMode>
);