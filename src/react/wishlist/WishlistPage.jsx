import React, { useEffect, useState } from "react";
import ProductsData from "../../api/product2.json";
import {
  clearWishlistLS,
  getWishlistFromLS,
  moveWishlistItemToCart,
  removeFromWishlistLS,
  updateWishlistBadge,
} from "../../wishlistStorage";

export const WishlistPage = () => {
  const [wishlistIds, setWishlistIds] = useState(() => getWishlistFromLS());

  useEffect(() => {
    updateWishlistBadge(wishlistIds);
  }, [wishlistIds]);

  useEffect(() => {
    const syncWishlist = () => setWishlistIds(getWishlistFromLS());
    window.addEventListener("wishlistUpdated", syncWishlist);
    window.addEventListener("storage", syncWishlist);
    return () => {
      window.removeEventListener("wishlistUpdated", syncWishlist);
      window.removeEventListener("storage", syncWishlist);
    };
  }, []);

  const savedProducts = ProductsData.filter((item) =>
    wishlistIds.includes(item.id)
  );

  const handleRemove = (id, name) => {
    const updated = removeFromWishlistLS(id, name);
    setWishlistIds(updated);
  };

  const handleMoveToCart = (product) => {
    const updated = moveWishlistItemToCart(product);
    setWishlistIds(updated);
  };

  const handleClearAll = () => {
    clearWishlistLS();
    setWishlistIds([]);
  };

  return (
    <section className="section-products wishlist-section">
      <div className="wishlist-header-bar">
        <div>
          <h2 className="section-common--heading">My Wishlist</h2>
          <p className="wishlist-count-text">
            {savedProducts.length === 0
              ? "No saved items yet"
              : `${savedProducts.length} saved ${
                  savedProducts.length === 1 ? "item" : "items"
                }`}
          </p>
        </div>

        {savedProducts.length > 0 && (
          <button
            type="button"
            className="wishlist-clear-btn"
            onClick={handleClearAll}
          >
            Clear Wishlist
          </button>
        )}
      </div>

      {savedProducts.length > 0 ? (
        <div id="productContainer">
          {savedProducts.map((product) => {
            const {
              id,
              brand,
              category,
              description,
              image,
              name,
              price,
              stock,
              rating,
            } = product;

            return (
              <div className="cards" key={id} id={`wishlist-card-${id}`}>
                <article className="information card">
                  <div className="card-top-row">
                    <span className="category">{category}</span>
                    <button
                      type="button"
                      className="wishlist-toggle-btn wishlisted"
                      onClick={() => handleRemove(id, name)}
                      aria-pressed="true"
                      aria-label={`Remove ${name} from wishlist`}
                      title="Remove from wishlist"
                    >
                      <i className="fa-solid fa-heart"></i>
                    </button>
                  </div>

                  <div className="imageContainer">
                    <img className="productImage" src={image} alt={name} />
                  </div>

                  <h2 className="productBrand">{brand} :-</h2>
                  <h2 className="productName">{name}</h2>

                  <div className="productRating">
                    {Array.from({ length: 5 }, (_, index) => (
                      <i
                        key={index}
                        className={
                          index < rating
                            ? "fa-solid fa-star"
                            : "fa-regular fa-star"
                        }
                      ></i>
                    ))}
                  </div>

                  <p className="productDescription">{description}</p>

                  <div className="productPriceElement">
                    <p className="productPrice">₹{price}</p>
                    <p className="productActualPrice">₹{price * 4}</p>
                  </div>

                  <div className="productStockElement">
                    <p className="productProperty">Total Stock Available :</p>
                    <p className="productStock">{stock}</p>
                  </div>

                  <div className="wishlist-card-actions">
                    <button
                      type="button"
                      className="add-to-cart-button"
                      onClick={() => handleMoveToCart(product)}
                    >
                      <i className="fa-solid fa-cart-shopping"></i>
                      Move To Cart
                    </button>
                    <button
                      type="button"
                      className="wishlist-remove-btn"
                      onClick={() => handleRemove(id, name)}
                    >
                      Remove
                    </button>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="wishlist-empty">
          <i className="fa-regular fa-heart wishlist-empty-icon"></i>
          <h3>Your wishlist is empty</h3>
          <p>
            Save gadgets and electronics you want to revisit by clicking the
            heart icon on any product card.
          </p>
          <a href="/products.html" className="add-to-cart-button">
            Browse Products
          </a>
        </div>
      )}
    </section>
  );
};
