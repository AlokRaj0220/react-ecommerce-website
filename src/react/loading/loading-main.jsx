import React from "react";
import ReactDOM from "react-dom/client";
import { Loading } from "./Loading";

const root = ReactDOM.createRoot(
  document.getElementById("global-loader")
);

root.render(<Loading />);