import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import ProductsData from "../../api/product2.json";

export const ProductPage = () => {

    const [products, setProducts] = useState([]);
    const [ratingFilter, setRatingFilter] = useState(0);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [sort, setSort] = useState("default");

    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 6;

    useEffect(() => {

        setProducts(ProductsData);

        const params = new URLSearchParams(window.location.search);

        const searchQuery = params.get("search");

        if (searchQuery) {

            setSearch(searchQuery);

        }

    }, []);

    // CATEGORY FILTER
    const categoryFiltered =
        category === "All"
            ? products
            : products.filter((item) => item.category === category);

    // SEARCH FILTER
    const searchedProducts = categoryFiltered.filter((item) => {

        const searchValue = search.toLowerCase();

        return (
            item.name.toLowerCase().includes(searchValue) ||
            item.brand.toLowerCase().includes(searchValue) ||
            item.category.toLowerCase().includes(searchValue)
        );

    });

    // RATING FILTER
    const ratingFiltered = searchedProducts.filter(
        (item) => item.rating >= ratingFilter
    );

    // PRICE SORT
    const sortedProducts = [...ratingFiltered].sort((a, b) => {

        if (sort === "low") return a.price - b.price;

        if (sort === "high") return b.price - a.price;

        return 0;
    });



    // PAGINATION
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

    const currentProducts = sortedProducts.slice(
        indexOfFirstProduct,
        indexOfLastProduct
    );

    const totalPages = Math.ceil(sortedProducts.length / productsPerPage);

    return (
        <section className="section-products">

            <h2 className="section-common--heading">All Products</h2>

            {search && (
                <p className="search_result">
                    Showing {sortedProducts.length} results for "{search}"
                </p>
            )}

            {/* SEARCH */}
            <div className="products_search">
                <input
                    type="text"
                    placeholder="Search Products..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setCurrentPage(1);
                    }}
                />
            </div>

            {/* RATING FILTER */}

            <div className="rating_filter">

                <button
                    className={ratingFilter === 0 ? "active_category" : ""}
                    onClick={() => {
                        setRatingFilter(0);
                        setCurrentPage(1);
                    }}
                >
                    All
                </button>

                <button
                    className={ratingFilter === 4 ? "active_category" : ""}
                    onClick={() => {
                        setRatingFilter(4);
                        setCurrentPage(1);
                    }}
                >
                    ⭐ 4 & up
                </button>

                <button
                    className={ratingFilter === 3 ? "active_category" : ""}
                    onClick={() => {
                        setRatingFilter(3);
                        setCurrentPage(1);
                    }}
                >
                    ⭐ 3 & up
                </button>

                <button
                    className={ratingFilter === 2 ? "active_category" : ""}
                    onClick={() => {
                        setRatingFilter(2);
                        setCurrentPage(1);
                    }}
                >
                    ⭐ 2 & up
                </button>

                <button
                    className={ratingFilter === 1 ? "active_category" : ""}
                    onClick={() => {
                        setRatingFilter(1);
                        setCurrentPage(1);
                    }}
                >
                    ⭐ 1 & up
                </button>

            </div>

            {/* CATEGORY FILTER */}

            <div className="category_filter">

                <button
                    className={category === "All" ? "active_category" : ""}
                    onClick={() => {
                        setCategory("All");
                        setCurrentPage(1);
                    }}
                >
                    All
                </button>

                <button
                    className={category === "Computers" ? "active_category" : ""}
                    onClick={() => {
                        setCategory("Computers");
                        setCurrentPage(1);
                    }}
                >
                    Computers
                </button>

                <button
                    className={category === "Mobile" ? "active_category" : ""}
                    onClick={() => {
                        setCategory("Mobile");
                        setCurrentPage(1);
                    }}
                >
                    Mobile
                </button>

                <button
                    className={category === "Audio" ? "active_category" : ""}
                    onClick={() => {
                        setCategory("Audio");
                        setCurrentPage(1);
                    }}
                >
                    Audio
                </button>

                <button
                    className={category === "Camera" ? "active_category" : ""}
                    onClick={() => {
                        setCategory("Camera");
                        setCurrentPage(1);
                    }}
                >
                    Camera
                </button>

                <button
                    className={category === "Gaming" ? "active_category" : ""}
                    onClick={() => {
                        setCategory("Gaming");
                        setCurrentPage(1);
                    }}
                >
                    Gaming
                </button>

                <button
                    className={category === "Smart Home" ? "active_category" : ""}
                    onClick={() => {
                        setCategory("Smart Home");
                        setCurrentPage(1);
                    }}
                >
                    Smart Home
                </button>

            </div>

            {/* PRICE SORT */}

            <div className="price_sort">

                <select
                    onChange={(e) => {
                        setSort(e.target.value);
                        setCurrentPage(1);
                    }}
                >

                    <option value="default">Sort By Price</option>
                    <option value="low">Price: Low → High</option>
                    <option value="high">Price: High → Low</option>

                </select>

            </div>


            <div className="reset_filter">

                <button
                    onClick={() => {

                        setSearch("");
                        setCategory("All");
                        setRatingFilter(0);
                        setSort("default");
                        setCurrentPage(1);

                    }}
                >

                    Reset Filters

                </button>

            </div>

            {/* PRODUCTS */}

            <div id="productContainer">

                {currentProducts.length > 0 ? (

                    currentProducts.map((curProduct) => (
                        <ProductCard
                            key={curProduct.id}
                            productData={curProduct}
                        />
                    ))

                ) : (

                    <p className="no_products">
                        No products found for "{search}"
                    </p>

                )}

            </div>

            {/* PAGINATION */}

            <div className="pagination">

                {Array.from({ length: totalPages }, (_, index) => (

                    <button
                        key={index}
                        className={currentPage === index + 1 ? "active_page" : ""}
                        onClick={() => setCurrentPage(index + 1)}
                    >
                        {index + 1}
                    </button>

                ))}

            </div>

        </section>
    );
};