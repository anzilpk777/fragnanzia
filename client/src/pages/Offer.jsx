import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useSearch } from "../Context/SearchContext";
import { useWishlist } from "../Context/WishlistContext";
import { useCart } from "../Context/CartContext";
import { FiHeart } from "react-icons/fi";
import "../style/product.css";

import arrowRight from "../assets/image/right.png";
import arrowLeft from "../assets/image/left.png";
import badge from "../assets/image/star.png";
import { getProducts } from "../services/admin-api-services/AdminService";

const Product = () => {
  const [products, setProducts] = useState([]);
  const { searchTerm } = useSearch();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();
  const scrollRef = useRef(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data || []);
      } catch (error) {
        console.error("Failed to load products", error);
      }
    };

    loadProducts();
  }, []);

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getSalePrice = (product) => Math.round(product.salePrice || product.price || 0);
  const getOriginalPrice = (product) => Math.round(product.price || product.salePrice || 0);

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "right" ? 500 : -500,
      behavior: "smooth",
    });
  };

  return (
    
    <section>
      <div className="featured-collections">

        {/* HEADER */}
        <article>
          <div className="featured-collection_head">
            <h1 className="featured-collection_title">
              Offer
            </h1>

            <div className="featured-collection_arrow">
              <img
                src={arrowLeft}
                alt=""
                className="featured-collection_arrow-buttons"
                onClick={() => scroll("left")}
              />
              <img
                src={arrowRight}
                alt=""
                className="featured-collection_arrow-buttons"
                onClick={() => scroll("right")}
              />
            </div>
          </div>
        </article>

        {/* PRODUCTS */}
        <article>
          <div
            className="featured-collection_products-carousel"
            ref={scrollRef}
          >
            {filteredProducts.slice(0, 6).map(product => (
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

                <Link to={`/product/${product._id}`}>
                  <div className="featured-collection_products-images">
                    <img src={product.image} alt={product.title} />
                  </div>
                </Link>

                <div className="featured-collection_products-text">
                  <h1 className="featured-collection_products-title">
                    {product.title}
                  </h1>

                  <div className="featured-collection_products-price-group">
                    <div className="price-item sale">
                      <span>Sale Price</span>
                      <h1 className="featured-collection_products-price-new">
                        Rs {getSalePrice(product)}
                      </h1>
                    </div>
                    {product.salePrice && product.salePrice < product.price && (
                      <div className="price-item mrp">
                        <span>MRP</span>
                        <h1 className="featured-collection_products-price-old">
                          Rs {getOriginalPrice(product)}
                        </h1>
                      </div>
                    )}
                  </div>
                </div>

                <button
                  className="featured-collection_products-button"
                  onClick={() => addToCart(product, 1)}
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </article>

      </div>
    </section>
  

  );
};

export default Product;
