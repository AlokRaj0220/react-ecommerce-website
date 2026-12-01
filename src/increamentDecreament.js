import { getCartProductFromLS } from "./getProducts";
import { updateCartProductTotal } from "./updateCartProductTotal";

export const increamentDecreament=(event,id,stock,price)=>{
    const currentCardElement=document.querySelector(`#card${id}`);
    const productQuantity=currentCardElement.querySelector(".productQuantity");
    const productPrice=currentCardElement.querySelector(".productPrice");

    let quantity=1;
    let localStoragePrice=0;

    //------------------------------------------------------------------------------
    //get the data from localStorage
    //...............................................................................
    let localCartProducts=getCartProductFromLS();
    let existingProd=localCartProducts.find((curprod)=> curprod.id===id);

    if (existingProd) {
        quantity=existingProd.quantity;
        localStoragePrice=existingProd.price;
    }else{
        localStoragePrice=price;
        price=price;
    }


    if (event.target.className==="cartIncrement") {
        if (quantity<stock) {
            quantity++;
        }else if(quantity===stock){
            quantity=stock;
            localStoragePrice=price*stock;
        }
    }


    if (event.target.className==="cartDecrement") {
        if (quantity>1) {
            quantity--;
        }else if(quantity===1){
            quantity=1;
        }
    }

    //finally we will update the price in localStorage
    localStoragePrice=price*quantity;
    localStoragePrice=Number(localStoragePrice.toFixed(2));// .toFixed() humlog ko ek Strting return karta hai
    // console.log(typeof(localStoragePrice));
    

     let updatedCart={id,quantity,price : localStoragePrice};
     updatedCart= localCartProducts.map((curprod)=>{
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

        productQuantity.innerText=quantity;
        productPrice.innerText=`₹${localStoragePrice}`;

        updateCartProductTotal()
}