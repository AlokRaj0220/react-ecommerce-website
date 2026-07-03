export function showToast(operation,id,name){
    const toast=document.createElement("div");
    toast.classList.add("toast")
//set the innerText pf the toast based on the operation
if (operation==="add") {
    // console.log(name);
    
    toast.innerText=`product with ID ${id} & NAME ${name} has been added.`;
}else{
    toast.innerText=`product with ID ${id} & NAME ${name} has been deleted.`;
}

document.body.appendChild(toast)

//to remove the toast automically here i use setTimeout
setTimeout(()=>{
    toast.remove();
},2000);
};