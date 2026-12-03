import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../style/pshow.css";
import "../style/product.css";
import badge from "../assets/image/star.png";
import { useCart } from "../Context/CartContext";
import { useWishlist } from "../Context/WishlistContext";
import { FiHeart } from "react-icons/fi";
import { getProducts } from "../services/admin-api-services/AdminService";

const Pshow = () => {

  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    category: "all",
    price: "all",
    sort: "latest",
  });
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [qty] = useState(1);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data || []);
      } catch (error) {
        console.log(error);
      }
    };

    loadProducts();
  }, []);

  const getProductPrice = (product) => Number(product.salePrice || product.price || 0);
  const getOriginalPrice = (product) => Number(product.price || product.salePrice || 0);

  const categories = Array.from(
    new Map(
      products
        .map((product) => product.category)
        .filter(Boolean)
        .map((category) => {
          const id = category._id || category.id || category;
          const title = category.title || category;

          return [id, { id, title }];
        })
    ).values()
  );

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters((previous) => ({ ...previous, [name]: value }));
  };

  const resetFilters = () => {
    setFilters({
      search: "",
      category: "all",
      price: "all",
      sort: "latest",
    });
  };

  const filteredProducts = products
    .filter((product) => {
      const title = product.title?.toLowerCase() || "";
      const categoryTitle = (product.category?.title || product.category || "").toLowerCase();
      const searchTerm = filters.search.toLowerCase();
      const productPrice = getProductPrice(product);
      const categoryId = product.category?._id || product.category?.id || product.category;

      const matchesSearch =
        title.includes(searchTerm) || categoryTitle.includes(searchTerm);
      const matchesCategory =
        filters.category === "all" || categoryId === filters.category;
      const matchesPrice =
        filters.price === "all" ||
        (filters.price === "under-500" && productPrice < 500) ||
        (filters.price === "500-1000" && productPrice >= 500 && productPrice <= 1000) ||
        (filters.price === "above-1000" && productPrice > 1000);

      return matchesSearch && matchesCategory && matchesPrice;
    })
    .sort((first, second) => {
      if (filters.sort === "price-low") {
        return getProductPrice(first) - getProductPrice(second);
      }

      if (filters.sort === "price-high") {
        return getProductPrice(second) - getProductPrice(first);
      }

      if (filters.sort === "name") {
        return (first.title || "").localeCompare(second.title || "");
      }

      return new Date(second.createdAt || 0) - new Date(first.createdAt || 0);
    });

  return (
    <section className="pshow-page">

      {/* HEADER */}
      <div className="pshow-header">
        <div>
          <h1 className="pshow-title">All Products</h1>
          <p className="pshow-breadcrumb">Home &gt; Products</p>
        </div>
      </div>

      <div className="pshow-filter-panel">
        <div className="pshow-filter-field search">
          <label>Search</label>
          <input
            type="text"
            name="search"
            value={filters.search}
            onChange={handleFilterChange}
            placeholder="Search product or category"
          />
        </div>

        <div className="pshow-filter-field">
          <label>Category</label>
          <select name="category" value={filters.category} onChange={handleFilterChange}>
            <option value="all">All Categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.title}
              </option>
            ))}
          </select>
        </div>

        <div className="pshow-filter-field">
          <label>Price</label>
          <select name="price" value={filters.price} onChange={handleFilterChange}>
            <option value="all">All Prices</option>
            <option value="under-500">Under Rs 500</option>
            <option value="500-1000">Rs 500 - Rs 1000</option>
            <option value="above-1000">Above Rs 1000</option>
          </select>
        </div>

        <div className="pshow-filter-field">
          <label>Sort</label>
          <select name="sort" value={filters.sort} onChange={handleFilterChange}>
            <option value="latest">Latest</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name</option>
          </select>
        </div>

        <button className="pshow-reset-btn" type="button" onClick={resetFilters}>
          Reset
        </button>
      </div>

      <p className="pshow-result-count">
        Showing {filteredProducts.length} of {products.length} products
      </p>

      {/* PRODUCTS GRID */}
      {filteredProducts.length === 0 ? (
        <div className="pshow-empty">
          <h2>No products found</h2>
          <p>Try changing your filters or search term.</p>
        </div>
      ) : (
        <div className="pshow-grid">

        {filteredProducts.map(product => (

          <div
            className="featured-collection_products-card"
            key={product._id}
          >

            <button
              className={isInWishlist(product) ? "wishlist-heart active" : "wishlist-heart"}
              onClick={() => toggleWishlist(product)}
              aria-label="Add to wishlist"
            >
              <FiHeart />
            </button>

            <img
              src={badge}
              alt=""
              className="featured-collection_products-badge"
            />

            {/* CLICK IMAGE → DETAILS PAGE */}
            <Link to={`/product/${product._id}`}>
              <div className="featured-collection_products-images">
                <img src={product.image} alt={product.title} />
              </div>
            </Link>

            <div className="featured-collection_products-text">

              <h1 className="featured-collection_products-title">
                {product.title}
                <br />
                {product.category?.title}
              </h1>

              <div className="featured-collection_products-price-group">
                <div className="price-item sale">
                  <span>Sale Price</span>
                  <h1 className="featured-collection_products-price-new">
                    Rs {Math.round(getProductPrice(product))}
                  </h1>
                </div>

                {product.salePrice && product.salePrice < product.price && (
                  <div className="price-item mrp">
                    <span>MRP</span>
                    <h1 className="featured-collection_products-price-old">
                      Rs {Math.round(getOriginalPrice(product))}
                    </h1>
                  </div>
                )}

              </div>

            </div>

            <button
              className="featured-collection_products-button"
              onClick={() => addToCart(product, qty)}
            >
              Add to Cart
            </button>

          </div>

        ))}

        </div>
      )}

    </section>
  );
};

export default Pshow;
