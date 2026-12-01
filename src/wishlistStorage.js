import { getCartProductFromLS } from "./getProducts";
import { showToast } from "./showToast";
import { updatedCartValue } from "./updatedCartValue";

const WISHLIST_STORAGE_KEY = "wishlistProductLS";

/** Read saved wishlist product IDs from localStorage. */
export const getWishlistFromLS = () => {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

/** Persist wishlist product IDs and sync navbar badge. */
const saveWishlistToLS = (wishlistIds) => {
  localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
  updateWishlistBadge(wishlistIds);
  window.dispatchEvent(new CustomEvent("wishlistUpdated", { detail: wishlistIds }));
};

/** Check whether a product ID is currently in the wishlist. */
export const isInWishlist = (id) => {
  return getWishlistFromLS().includes(id);
};

/** Update the navbar wishlist count badge if present in the DOM. */
export const updateWishlistBadge = (wishlistIds = getWishlistFromLS()) => {
  const badge = document.querySelector("#wishlistCount");
  if (!badge) return;
  const count = wishlistIds.length;
  badge.innerText = count > 0 ? `${count}` : "";
  badge.style.display = count > 0 ? "inline-flex" : "none";
};

/** Toggle a product ID in or out of the wishlist. */
export const toggleWishlistItem = (id, name = "Product") => {
  const current = getWishlistFromLS();
  const exists = current.includes(id);
  const updated = exists
    ? current.filter((itemId) => itemId !== id)
    : [...current, id];

  saveWishlistToLS(updated);
  showToast(exists ? "wishlist-remove" : "wishlist-add", id, name);
  return !exists;
};

/** Remove a specific product ID from the wishlist. */
export const removeFromWishlistLS = (id, name = "Product") => {
  const updated = getWishlistFromLS().filter((itemId) => itemId !== id);
  saveWishlistToLS(updated);
  showToast("wishlist-remove", id, name);
  return updated;
};

/** Remove all items from the wishlist. */
export const clearWishlistLS = () => {
  saveWishlistToLS([]);
};

/** Move a wishlist product into the cart (preserving cartProductLS structure). */
export const moveWishlistItemToCart = (product) => {
  const { id, price, stock, name } = product;
  const cartProducts = getCartProductFromLS();
  const existing = cartProducts.find((item) => item.id === id);

  let updatedCart;
  if (existing) {
    const nextQty = existing.quantity < stock ? existing.quantity + 1 : stock;
    const nextPrice = Number((price * nextQty).toFixed(2));
    updatedCart = cartProducts.map((item) =>
      item.id === id ? { id, quantity: nextQty, price: nextPrice } : item
    );
  } else {
    updatedCart = [
      ...cartProducts,
      { id, quantity: 1, price: Number(price.toFixed(2)) },
    ];
  }

  localStorage.setItem("cartProductLS", JSON.stringify(updatedCart));
  updatedCartValue(updatedCart);
  showToast("add", id, name);

  const remainingWishlist = getWishlistFromLS().filter((itemId) => itemId !== id);
  saveWishlistToLS(remainingWishlist);
  return remainingWishlist;
};
