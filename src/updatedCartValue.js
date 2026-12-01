
export const updatedCartValue=(cartProducts)=>{
    const cartValue=document.querySelector("#cartValue");
    if (!cartValue) return;
    return (cartValue.innerText=`${cartProducts.length}`)
}