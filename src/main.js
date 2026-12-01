// import './style.css';
// import products from "./api/products.json"; 
// console.log(products);

// fetch('src/api/products.json')
//   .then(res => res.json())
//   .then(data => {
//     console.log("Products loaded:", data);
//   })
//   .catch(err => {
//     console.error("Error loading products:", err);
//   });

import './style.css'; // ✅ This is correct for Vite

import products from './api/products.json'; // ✅ Must be RELATIVE path
import { showProductContainer } from './homeProductCards';
import { getCartProductFromLS } from './getProducts';
import { updatedCartValue } from './updatedCartValue';
import { updateWishlistBadge } from './wishlistStorage';
import "./react/theme/theme-main.jsx";





//define a function name 'showProductContainer' that takes an array of products as input.
// showProductContainer(products)
const productContainer = document.querySelector("#productContainer");

if(productContainer){
   showProductContainer(products);
}

const loader = document.getElementById("global-loader");

if (loader) {
  setTimeout(() => {
    loader.style.display = "none";
  }, 1200);
}

// ✅ Page refresh hone ke turant baad localStorage se cart fetch karo
const productsInCart = getCartProductFromLS();
updatedCartValue(productsInCart); // ✅ yahi line cart count update karegi
updateWishlistBadge();




const navbar = document.querySelector(".navbar");
const openBtn = document.getElementById("menu-open");
const closeBtn = document.getElementById("menu-close");

if (openBtn && closeBtn && navbar) {
  openBtn.addEventListener("click", () => {
    navbar.classList.add("active");
    openBtn.style.display = "none";
    closeBtn.style.display = "block";
  });

  closeBtn.addEventListener("click", () => {
    navbar.classList.remove("active");
    openBtn.style.display = "block";
    closeBtn.style.display = "none";
  });
}



