import { getCartProductFromLS } from "./getProducts"

export const updateCartProductTotal=()=>{
    let localCartProducts=getCartProductFromLS();
    let initialValue=0;
    let totalProductPrice=localCartProducts.reduce((accum,currelem)=>{
        let productPrice=parseFloat(currelem.price)||0;
        return accum+productPrice
    },initialValue);

    const formattedSubTotal=Number(totalProductPrice.toFixed(2));
    const tax=formattedSubTotal>0?50:0;
    const formattedFinalTotal=Number((formattedSubTotal+tax).toFixed(2));

    let productSubTotal=document.querySelector(".productSubTotal");
    if (productSubTotal) {
        productSubTotal.innerText=`₹${formattedSubTotal}`;
    }

    let productTax=document.querySelector(".productTax");
    if (productTax) {
        productTax.innerText=`₹${tax}`;
    }

    let productFinalTotal=document.querySelector(".productFinalTotal");
    if (productFinalTotal) {
        productFinalTotal.innerText=`₹${formattedFinalTotal}`;
    }
}