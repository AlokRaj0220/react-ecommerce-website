import React, { useEffect, useState } from "react";
import { addToCart } from "../../addToCart";
import { isInWishlist, toggleWishlistItem } from "../../wishlistStorage";

const escapeRegExp = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const highlightMatch = (text, query) => {
    const trimmed = query.trim();
    if (!trimmed) return text;
    const regex = new RegExp(`(${escapeRegExp(trimmed)})`, "gi");
    const parts = text.split(regex);
    return parts.map((part, idx) =>
        part.toLowerCase() === trimmed.toLowerCase() ? (
            <mark key={idx}>{part}</mark>
        ) : (
            part
        )
    );
};

const ProductCard = ({ productData, searchQuery = "" }) => {

    const { id, brand, category, description, image, name, price, stock, rating } = productData;

    const [quantity, setQuantity] = useState(1);
    const [wishlisted, setWishlisted] = useState(() => isInWishlist(id));

    useEffect(() => {
        const handleSync = () => setWishlisted(isInWishlist(id));
        window.addEventListener("wishlistUpdated", handleSync);
        window.addEventListener("storage", handleSync);
        return () => {
            window.removeEventListener("wishlistUpdated", handleSync);
            window.removeEventListener("storage", handleSync);
        };
    }, [id]);

    const handleToggleWishlist = () => {
        const nextState = toggleWishlistItem(id, name);
        setWishlisted(nextState);
    };

    const increase = () => {
        if (quantity < stock) {
            setQuantity(quantity + 1);
        }
    };

    const decrease = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1);
        }
    };

    const handleAddToCart = (event) => {

        addToCart(event, id, stock, name);

        // window.location.href = "/addToCart.html";

    };

    return (

        <div className="cards" id={`card${id}`}>

            <article className="information card">

                <div className="card-top-row">
                    <span className="category">{category}</span>
                    <button
                        type="button"
                        className={`wishlist-toggle-btn ${wishlisted ? "wishlisted" : ""}`}
                        onClick={handleToggleWishlist}
                        aria-pressed={wishlisted}
                        aria-label={wishlisted ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
                        title={wishlisted ? "Remove from wishlist" : "Save to wishlist"}
                    >
                        <i className={wishlisted ? "fa-solid fa-heart" : "fa-regular fa-heart"}></i>
                    </button>
                </div>

                <div className="imageContainer">
                    <img className="productImage" src={image} alt={name} />
                </div>

                <h2 className="productBrand">{brand} :-</h2>

                <h2 className="productName">
                    {highlightMatch(name, searchQuery)}
                </h2>


                <div className="productRating">

                    {Array.from({ length: 5 }, (_, index) => {

                        return (

                            <i
                                key={index}
                                className={
                                    index < rating
                                        ? "fa-solid fa-star"
                                        : "fa-regular fa-star"
                                }
                            ></i>

                        );

                    })}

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

                <div className="productQuantityElement">

                    <p className="productproperty">Quantity(pieces)</p>

                    <div className="stockElement">

                        <button className="cartDecrement" onClick={decrease}>
                            -
                        </button>

                        <p className="productQuantity">{quantity}</p>

                        <button className="cartIncrement" onClick={increase}>
                            +
                        </button>

                    </div>

                </div>

                <button
                    className="add-to-cart-button"
                    onClick={(event) => handleAddToCart(event)}
                >
                    <i className="fa-solid fa-cart-shopping"></i>
                    Add To Cart
                </button>

            </article>

        </div>

    );
};

export default ProductCard;