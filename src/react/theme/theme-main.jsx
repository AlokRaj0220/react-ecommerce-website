import React from "react";
import ReactDOM from "react-dom/client";
import { ThemeProvider, DarkLight } from "./ThemeProvider";
import "./DarkLight.css";

const mountTheme = () => {
  const rootElement = document.getElementById("theme-toggle");

  if (rootElement) {
    ReactDOM.createRoot(rootElement).render(
      <ThemeProvider>
        <DarkLight />
      </ThemeProvider>
    );
  }
};

document.addEventListener("DOMContentLoaded", mountTheme);
