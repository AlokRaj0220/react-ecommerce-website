import products from "./api/product2.json";
import { fetchQuantityFromCartLS } from "./fetchQuantityFromCartLS";
import { getCartProductFromLS } from "./getProducts";
import { increamentDecreament } from "./increamentDecreament";

import { removeProdFromCart } from "./removeProdFromCart";
import { updateCartProductTotal } from "./updateCartProductTotal";
import { updatedCartValue } from "./updatedCartValue";
// import { showProductContainer } from "./homeProductCards";

let cartProducts = getCartProductFromLS();

let filterProducts = products.filter((curProd) => {
    // console.log(curProd);//from this we get all the details of api-products.json
    return cartProducts.some((currelem) => {
        return currelem.id === curProd.id;
    })
});

console.log(filterProducts);


const carElement = document.querySelector("#productCartContainer");
const templateContainer = document.querySelector("#productCartTemplate");


export const showCartProducts = () => {
    filterProducts.forEach((curProdd) => {
        const { brand, category, id, image, name, price, stock } = curProdd;

        const productClone = document.importNode(templateContainer.content, true);

        const lsActualData = fetchQuantityFromCartLS(id, price);

        productClone.querySelector("#cardValue").setAttribute("id", `card${id}`)
        productClone.querySelector(".category").textContent = category;
        productClone.querySelector(".productImage").src = image;
        // productClone.querySelector(".productName").textContent = brand;
        //    productClone.querySelector(".productStock").textContent=stock;
        productClone.querySelector(".productName").textContent = name;

        productClone.querySelector(".productPrice").innerHTML = `₹${lsActualData.price}`;
        productClone.querySelector(".productQuantity").textContent=lsActualData.quantity;


        productClone.querySelector(".stockElement").addEventListener("click",(event)=>{
            increamentDecreament(event,id,stock,price);
        });


        productClone.querySelector(".remove-to-cart-button").addEventListener("click",()=> removeProdFromCart(id,name));


        carElement.appendChild(productClone)
    })
}


// carElement.addEventListener("click",removeItem)
updatedCartValue(cartProducts)
showCartProducts();
updateCartProductTotal();
// showProductContainer();