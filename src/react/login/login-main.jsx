
// alert("React contact-main loaded");

import React from "react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Auth0Provider } from "@auth0/auth0-react";
import Login from "./Login.jsx";
const container = document.getElementById("login-react");

if (container) {
  createRoot(container).render(
    <StrictMode>
        <Auth0Provider
        domain="dev-1xe80fohtyl5jge5.us.auth0.com"
        clientId="bBMS66JSqPE1IRPWt84PUWUw3lwC31Xx"
        authorizationParams={{ redirect_uri: window.location.origin }}
        >
      <Login />
    
    </Auth0Provider>
    </StrictMode>
  );
}
 else {
  console.error("contact-react div not found");
}
