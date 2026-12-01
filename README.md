# Alok Store — E-Commerce Frontend Application

A multi-page frontend e-commerce web application built with **Vite**, **React 19**, and **vanilla JavaScript** for browsing electronics and gadgets, filtering and sorting a 50-item product catalog, saving items to a wishlist, managing a persistent shopping cart, organizing a shopping planner list, and toggling light/dark themes.

Repository: [github.com/AlokRaj0220/react-ecommerce-website](https://github.com/AlokRaj0220/react-ecommerce-website)

---

## Key Features

- **Home Storefront (`index.html`)**
  - Hero banner, promotional discount cards, and store policy highlights (shipping, returns, money-back guarantee, 24/7 support).
  - Featured product grid (16 items loaded from `src/api/products.json`) rendered via HTML `<template>` cloning with per-card stock counts, quantity increment/decrement controls, and **Add To Cart** actions.
- **Full Product Catalog (`products.html`)**
  - Displays all 50 products from `src/api/product2.json`.
  - **Live Search** by product name, brand, or category, with URL query support (`?search=...`) and highlighted search matches.
  - **Category Filtering** across `All`, `Computers`, `Mobile`, `Audio`, `Wearables`, `Video`, `Camera`, `Furniture`, `Storage`, `Gaming`, `Smart Home`, `Networking`, and `Transport`.
  - **Rating Filter** (`All`, `4 & up`, `3 & up`, `2 & up`, `1 & up`).
  - **Price Sorting** (`Default`, `Price: Low → High`, `Price: High → Low`) and a **Reset Filters** control.
  - **Pagination** (6 products per page) and per-card stock-bounded quantity controls with toast notifications.
- **Persistent Wishlist (`wishlist.html` & `src/wishlistStorage.js`)**
  - Heart toggle buttons on every product card across both the Home page (`index.html`) and Products catalog (`products.html`), persisted in `localStorage` (`wishlistProductLS`) with a live navbar badge (`#wishlistCount`) and toast notifications.
  - Dedicated **Wishlist** page (`src/react/wishlist/WishlistPage.jsx`) to view saved products, move items directly into the shopping cart, remove individual items, or clear the entire wishlist.
- **Persistent Shopping Cart (`src/addToCart.html`)**
  - Persists cart items in `localStorage` (`cartProductLS`) and syncs the navbar cart item badge (`#cartValue`) across pages.
  - Supports incrementing/decrementing item quantities, removing items with toast alerts, and computing live subtotal, tax (₹50 when cart has items), and final total.
- **Shopping Planner / Lists (`shoppingPlanner.html`)**
  - Interactive checklist persisted in `localStorage` (`shoppingPlanner`) with live date/time display.
  - Add, edit, check/uncheck, delete individual items, clear all items, and launch a direct product search (`/products.html?search=<item>`) for any list entry.
- **Light / Dark Theme Toggle (`src/react/theme/ThemeProvider.jsx`)**
  - React Context provider that toggles `data-theme` on `document.body` and persists preference in `localStorage` (`theme`).
- **Contact Page (`contact.html`)**
  - Embedded Google Maps location view and a contact form wired to Formspree.
- **Authentication (`login.html`)**
  - Sign-in and logout flow powered by the Auth0 React SDK (`@auth0/auth0-react`).
- **Responsive Navigation & Page Loader**
  - Mobile slide-out navigation drawer and page-load spinner overlay (`src/react/loading/Loading.jsx`).

---

## Tech Stack

- **Build Tool:** Vite (`^7.0.4`) with multi-page Rollup entry points (`vite.config.js`)
- **UI Framework:** React (`^19.2.4`) & React DOM (`^19.2.4`)
- **Languages:** JavaScript (ES Modules), JSX, HTML5, CSS3
- **Styling & Icons:** Custom CSS (`src/style.css` and component stylesheets), `styled-components` (`^6.3.11`), `react-icons` (`^5.6.0`), Font Awesome 6.7.2 (CDN)
- **Authentication:** `@auth0/auth0-react` (`^2.12.0`), `@auth0/auth0-spa-js` (`^2.13.1`)
- **Client Persistence:** Browser `localStorage`

> Note: `react-router-dom` (`^7.13.1`) is included in `package.json`, while page navigation currently uses Vite's multi-page HTML entry points.

---

## Project Structure

```text
.
├── public/                     # Static images, brand logos, and product assets
│   └── images/                 # Product catalog images
├── src/
│   ├── api/
│   │   ├── products.json       # Featured 16-product dataset (home page)
│   │   └── product2.json       # Full 50-product dataset with ratings (catalog & cart)
│   ├── react/
│   │   ├── contact/            # Contact page React component, entrypoint, and styles
│   │   ├── loading/            # Global loading spinner component
│   │   ├── login/              # Auth0 login/logout component and styles
│   │   ├── navbar/             # Standalone React navbar component
│   │   ├── products/           # ProductPage (search/filter/sort/pagination) & ProductCard
│   │   ├── shoppingPlanner/    # Shopping planner checklist component and styles
│   │   ├── theme/              # Light/Dark ThemeProvider and toggle button
│   │   └── wishlist/           # Wishlist page React component and entrypoint
│   ├── addToCart.html          # Shopping cart page
│   ├── addToCart.js            # Add-to-cart localStorage logic
│   ├── fetchQuantityFromCartLS.js
│   ├── getProducts.js          # Read cart items from localStorage
│   ├── homeProductCards.js     # Render home product cards from <template>
│   ├── homeQuantityToggle.js   # Home card quantity increment/decrement
│   ├── increamentDecreament.js # Cart item quantity updates
│   ├── main.js                 # Global entry script (theme, cart/wishlist badges, mobile nav)
│   ├── removeProdFromCart.js   # Remove cart item & update totals
│   ├── showAddToCarts.js       # Render cart items on addToCart.html
│   ├── showToast.js            # Toast notifications for cart & wishlist actions
│   ├── style.css               # Global stylesheet & dark mode variables
│   ├── updateCartProductTotal.js
│   ├── updatedCartValue.js     # Sync navbar cart counter
│   └── wishlistStorage.js      # Shared wishlist localStorage, badge sync & move-to-cart helpers
├── contact.html                # Contact page entry
├── footer.js                   # Shared footer injector module
├── index.html                  # Home page entry
├── login.html                  # Auth0 login page entry
├── package.json
├── products.html               # Product catalog page entry
├── shoppingPlanner.html        # Shopping planner page entry
├── vite.config.js              # Multi-page Vite build configuration
└── wishlist.html               # Wishlist page entry
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18+ recommended) and **npm**

### Installation & Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/AlokRaj0220/react-ecommerce-website.git
   cd react-ecommerce-website
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Preview the production build locally:**
   ```bash
   npm run preview
   ```

---

## Known Limitations & Future Improvements

- **Static Product Data:** Product listings are served from local JSON files (`src/api/products.json` and `src/api/product2.json`) rather than a backend REST/GraphQL API.
- **Client-Side State Only:** Cart items, wishlist items, shopping planner lists, and theme preferences are stored in browser `localStorage`, so they do not persist across different devices or user accounts.
- **No Checkout / Payment Gateway:** The cart calculates order totals locally; payment processing and order placement are not yet implemented.
- **Environment Configuration:** Auth0 domain/client ID (`src/react/login/login-main.jsx`) and the Formspree form endpoint (`src/react/contact/Contact.jsx`) are currently embedded directly in the frontend source and should be moved to `VITE_*` environment variables for production deployments.
- **Footer Newsletter & Promo UI:** The footer newsletter form and static policy copy are UI-only placeholders without backend subscription handling.
