// import { updatedCartValue } from "./updatedCartValue";

export const getCartProductFromLS=()=>{
    let cartProducts=localStorage.getItem("cartProductLS");
    // console.log(cartProducts);
    
    if (!cartProducts) {
        return [];
    }
    cartProducts=JSON.parse(cartProducts);

    //ye isliye likhey taki card hamesha uptodate rahe
    // updatedCartValue(cartProducts);
    // console.log(cartProducts);
    
    return cartProducts;
};