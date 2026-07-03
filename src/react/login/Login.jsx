//domainName:- dev-1xe80fohtyl5jge5.us.auth0.com
//clientID:-   bBMS66JSqPE1IRPWt84PUWUw3lwC31Xx

import React from "react";

import styled from "styled-components";
import "./login.css";
import { useAuth0 } from "@auth0/auth0-react";

const Login = () => {
  const {
    loginWithRedirect,
    logout, 
    isAuthenticated,
    isLoading
  } = useAuth0();

  if (isLoading) return <p>Loading...</p>;

  return (
    <>
      {isAuthenticated ? (
        <button
          onClick={() =>
            logout({ logoutParams: { returnTo: window.location.origin } })
          }
        >
          Logout
        </button>
      ) : (
        <button onClick={() => loginWithRedirect()}>
          Login with Auth0
        </button>
      )}
    </>
  );
};

export default Login;
