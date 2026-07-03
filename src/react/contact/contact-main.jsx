
// alert("React contact-main loaded");

import React from "react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {Contact} from "./contact.jsx";

const container = document.getElementById("contact-react");

if (container) {
  createRoot(container).render(
    <StrictMode>
      <Contact />
    </StrictMode>
  );
}
 else {
  console.error("contact-react div not found");
}
