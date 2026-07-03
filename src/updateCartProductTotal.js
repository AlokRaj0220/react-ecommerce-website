import { getCartProductFromLS } from "./getProducts"

export const updateCartProductTotal=()=>{
    let localCartProducts=getCartProductFromLS();
    let initialValue=0;
    let totalProductPrice=localCartProducts.reduce((accum,currelem)=>{
        let productPrice=parseInt(currelem.price)||0;
        return accum+productPrice
    },initialValue);

    console.log(totalProductPrice);

    let productSubTotal=document.querySelector(".productSubTotal")
    
    productSubTotal.innerText=totalProductPrice;

    let productFinalTotal=document.querySelector(".productFinalTotal");
    // let tax=Number(productTax.innerText);
    productFinalTotal.innerText =`₹${totalProductPrice + 50}`;


}