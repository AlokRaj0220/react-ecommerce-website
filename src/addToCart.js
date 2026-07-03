import { getCartProductFromLS } from "./getProducts";
import { showToast } from "./showToast";
import { updatedCartValue } from "./updatedCartValue";

// document.addEventListener("DOMContentLoaded",()=>{
//    getCartProductFromLS();
// });

export const addToCart=(event,id,stock,name)=>{

    let arrLocalStorageProduct=getCartProductFromLS();

    const currentProdElem=document.querySelector(`#card${id}`);
    // console.log(currentProdElem);

    //example that how to change the inner text dynamically
    // const add=currentProdElem.querySelector(".add-to-cart-button");
    // console.log(add);
    // add.innerText="hello";
    
    let quantity=currentProdElem.querySelector(".productQuantity").innerText;
    let price=currentProdElem.querySelector(".productPrice").innerText;
    // console.log(`Quantity:-${quantity} , total price:-${(price*quantity)}`);
    price=price.replace("₹","")

      let existingProd=arrLocalStorageProduct.find((currProd)=>currProd.id===id);

     if (existingProd && quantity>1) {
        quantity=Number(existingProd.quantity)+Number(quantity);
        price=Number(price*quantity);
        let updatedCart={id,quantity,price};
       updatedCart= arrLocalStorageProduct.map((curprod)=>{
            // if (curprod.id===id) {
            //     // id:id;
            //     // quantity:quantity;
            //     // price:price;
            //     //or
            //     // id,quantity,price;
            //     //or
            //     updatedCart;
            // }else{
            //     curprod;
            // }
            //or
            return curprod.id===id ? updatedCart : curprod;
        });
        // console.log(updatedCart);
        
        localStorage.setItem("cartProductLS",JSON.stringify(updatedCart));
        //Show toast when product added to the cart
        showToast("add",id,name);
     }
     if (existingProd) {
        return false;
     }

    price=Number(price*quantity);
    quantity=Number(quantity)


   

//this is my code     
    // if (existingProd) {
    //     if (existingProd.quantity!==quantity && existingProd.price!==price) {
    //         existingProd.quantity=quantity+Number(existingProd.quantity);
    //         existingProd.price=price;

    //         localStorage.setItem("cartProductLS",JSON.stringify(arrLocalStorageProduct));

    // updatedCartValue(arrLocalStorageProduct)
    //     }
    //     return;
    // }

    let updatedCart={id,quantity,price};
    // console.log(id);
    arrLocalStorageProduct.push(updatedCart);
    localStorage.setItem("cartProductLS",JSON.stringify(arrLocalStorageProduct));

    

    updatedCartValue(arrLocalStorageProduct)

    //Show toast when product added to the cart
    showToast("add",id,name);
}
