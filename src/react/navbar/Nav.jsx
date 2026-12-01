import React, { useState } from "react";
import { CgMenu, CgClose } from "react-icons/cg";
import styled from "styled-components";

const StyledNav = styled.header`
  .mobile-navbar-btn {
    display: none;
    background: transparent;
    border: none;
    cursor: pointer;
  }

  .mobile-nav-icon {
    font-size: 3rem;
    color: var(--buttonColor);
  }

  @media (max-width: 768px) {
    .section-navbar .container {
      flex-direction: column;
      gap: 2rem;
    }

    .navbar {
      position: relative;
    }

    .navbar ul {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100vh;
      background: var(--backgroundSecondary);

      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;

      transform: translateX(100%);
      transition: all 0.3s ease;
      z-index: 999;
    }

    .navbar.active ul {
      transform: translateX(0);
    }

    .mobile-navbar-btn {
      display: block;
      position: absolute;
      top: 1.5rem;
      right: 2rem;
      z-index: 1000;
    }

    .close-outline {
      display: none;
    }

    .active .menu-outline {
      display: none;
    }

    .active .close-outline {
      display: block;
    }

    .navbar ul li a {
      font-size: 2.4rem;
    }
  }
`;

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <StyledNav>
      <header className="section-navbar">
        
        {/* TOP BAR SAME AS YOUR HTML */}
        <section className="top_txt">
          <div className="head container">
            <div className="head_txt">
              <p>free shipping, 30-day return or refund guarantee.</p>
            </div>

            <div className="sing_in_up">
              <a href="/login.html">SIGN IN</a>
              <a href="/login.html">SIGN UP</a>
            </div>
          </div>
        </section>

        {/* MAIN NAV */}
        <div className="container">
          <div className="navbar-brand">
            <a href="/index.html">
              <img
                src="/ALOKSecondStoreLogo.png"
                alt="logo"
                className="logo"
              />
            </a>
          </div>

          <div className={menuOpen ? "navbar active" : "navbar"}>
            <ul>
              <li><a href="/index.html" className="nav-link">Home</a></li>
              <li><a href="/index.html#about" className="nav-link">About</a></li>
              <li><a href="/products.html" className="nav-link active">Product</a></li>
              <li><a href="/contact.html" className="nav-link">Contact</a></li>
              <li><a href="/wishlist.html" className="nav-link">Wishlist <span id="wishlistCount" className="wishlist-nav-count"></span></a></li>
              <li><a href="/shoppingPlanner.html" className="nav-link">Lists</a></li>

              <li>
                <div id="theme-toggle"></div>
              </li>

              <li>
                <a href="/src/addToCart.html" className="nav-link add-to-cart-button">
                  <i className="fa-solid fa-cart-shopping" id="cartValue">0</i>
                </a>
              </li>
            </ul>

            {/* MOBILE BUTTON */}
            <div className="mobile-navbar-btn">
              <CgMenu
                className="mobile-nav-icon menu-outline"
                onClick={() => setMenuOpen(true)}
              />
              <CgClose
                className="mobile-nav-icon close-outline"
                onClick={() => setMenuOpen(false)}
              />
            </div>
          </div>
        </div>
      </header>
    </StyledNav>
  );
};

export default Nav;