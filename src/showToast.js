export function showToast(operation, id, name) {
    const toast = document.createElement("div");
    toast.classList.add("toast");

    if (operation === "add") {
        toast.innerText = `product with ID ${id} & NAME ${name} has been added.`;
    } else if (operation === "wishlist-add") {
        toast.innerText = `${name} added to wishlist.`;
    } else if (operation === "wishlist-remove") {
        toast.innerText = `${name} removed from wishlist.`;
    } else {
        toast.innerText = `product with ID ${id} & NAME ${name} has been deleted.`;
    }

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 2000);
}
