// The document. ImportNode() method to clone the content of a <template> element.

import { addToCart } from "./addToCart";
import { homeQuantityToggle } from "./homeQuantityToggle";
import { isInWishlist, toggleWishlistItem } from "./wishlistStorage";

// ImportNode(): This is a method of the document object. It is used to import a node from another document or from a <template> element.

// true: This parameter indicates whether to recursively import all descendant nodes of the imported node (true) or not (false). By setting it to true, all descendant nodes of the <template> content will also be cloned.

// document.importNodes (templateContainer.content, true); clones the content of a <template> element, including all its descendant nodes, and stores it in the product Clone variable. This allows you to create a copy of the template content that can be manipulated and inserted into the DOM as needed.

// Very Important

// The document.importNode() method is specifically designed to work with <template> elements. These elements are special in that their content is inert and not rendered by the browser until it's explicitly cloned and inserted into the DOM



const productContainer=document.querySelector("#productContainer");
const productTemplate=document.querySelector("#productTemplate")

export const showProductContainer=(products)=>{
    if (!products) {
        return false;
    }

    products.forEach((curProd) => {
        const {brand,category,description,id,image,name,price,stock,}=curProd;

        // console.log(name);
        
        const productClone=document.importNode(productTemplate.content,true);
        // console.log(productClone);

        productClone.querySelector("#cardValue").setAttribute("id",`card${id}`)
        productClone.querySelector(".productName").textContent=name;

        productClone.querySelector(".productImage").src=image

        // productClone.querySelector(".productPrice").innerHTML=`<i class="fa-solid fa-indian-rupee-sign"></i>${price}`
        productClone.querySelector(".productPrice").innerHTML=`₹${price}`

        // productClone.querySelector(".productActualPrice").innerHTML=`<i class="fa-solid fa-indian-rupee-sign"></i>${price*4}`
        productClone.querySelector(".productActualPrice").innerHTML=`₹${price*4}`

        productClone.querySelector(".productBrand").textContent=`${brand} :-`;

        productClone.querySelector(".category").textContent=category;

        productClone.querySelector(".productStock").textContent=stock;

        productClone.querySelector(".productDescription").textContent=description;

        productClone.querySelector(".stockElement").addEventListener("click",(event)=>{
            homeQuantityToggle(event,id,stock);
        });

        productClone.querySelector(".add-to-cart-button").addEventListener("click", (event)=>{
            addToCart(event,id,stock,name);
        });

        const wishlistBtn = productClone.querySelector(".wishlist-toggle-btn");
        if (wishlistBtn) {
            const syncWishlistBtn = (saved) => {
                wishlistBtn.classList.toggle("wishlisted", saved);
                wishlistBtn.setAttribute("aria-pressed", String(saved));
                wishlistBtn.setAttribute(
                    "aria-label",
                    saved ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`
                );
                wishlistBtn.title = saved ? "Remove from wishlist" : "Save to wishlist";
                const icon = wishlistBtn.querySelector("i");
                if (icon) {
                    icon.className = saved ? "fa-solid fa-heart" : "fa-regular fa-heart";
                }
            };

            syncWishlistBtn(isInWishlist(id));
            wishlistBtn.addEventListener("click", () => {
                const saved = toggleWishlistItem(id, name);
                syncWishlistBtn(saved);
            });
        }

        productContainer.append(productClone);
    });
};
// cardValue
//<i class="fa-solid fa-indian-rupee-sign"></i>

// const productContainer = document.querySelector(".productContainer");
// const productTemplate = document.querySelector(".productTemplate");

// export const showProductContainer = (products) => {
//   if (!products || !Array.isArray(products)) return false;

//   products.forEach((curProd) => {
//     const { brand, category, id, image, name, price, stock } = curProd;

//     // 1. Clone the template content
//     const clone = productTemplate.content.cloneNode(true);

//     // 2. Populate the cloned content
//     clone.querySelector(".productImage").src = image;
//     clone.querySelector(".productImage").alt = name;
//     clone.querySelector(".productName").textContent = name;
//     clone.querySelector(".productPrice").textContent = price;

//     // 3. Append to container
//     productContainer.appendChild(clone);
//   });
// };

