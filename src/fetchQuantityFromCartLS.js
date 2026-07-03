import { getCartProductFromLS } from "./getProducts";

export const fetchQuantityFromCartLS=(id,price)=>{
    let cartProducts=getCartProductFromLS();

    let existingProduct=cartProducts.find((currProduct)=>{
        return currProduct.id===id;
        
    })

    let quantity=1;
        if (existingProduct) {
            quantity=existingProduct.quantity;
            price=existingProduct.price;
        }

        return {quantity,price};
}
