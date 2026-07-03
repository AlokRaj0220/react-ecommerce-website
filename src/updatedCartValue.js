
export const updatedCartValue=(cartProducts)=>{
    const cartValue=document.querySelector("#cartValue");
    return (cartValue.innerText=`${cartProducts.length}`)
    // cartValue.innerText=`${cartProducts.length}`;
}