import { getCartProductFromLS } from "./getProducts"
import { showCartProducts } from "./showAddToCarts";
import { showToast } from "./showToast";
import { updateCartProductTotal } from "./updateCartProductTotal";
// import {showCartProducts} from "./showAddToCarts"
import { updatedCartValue } from "./updatedCartValue";
export const removeProdFromCart=(id,name)=>{
    let cartProducts=getCartProductFromLS();
    cartProducts=cartProducts.filter((curproducts)=>{
        return curproducts.id!==id;

    })

        localStorage.setItem("cartProductLS",JSON.stringify(cartProducts));
        

    //to remove the div onclick    
        let removeDiv=document.getElementById(`card${id}`);
        if (removeDiv) {
            removeDiv.remove();
    //Show toast when product added to the cart
            showToast("delete",id,name);
        }

        updatedCartValue(cartProducts);
//   showCartProducts()

       updateCartProductTotal()
}
