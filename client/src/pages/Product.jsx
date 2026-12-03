import React, { useEffect, useEffectEvent, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useSearch } from "../Context/SearchContext";
import { useCart } from "../Context/CartContext";
import { useWishlist } from "../Context/WishlistContext";
import { FiHeart } from "react-icons/fi";
import arrowRight from "../assets/image/right.png";
import arrowLeft from "../assets/image/left.png";
import badge from "../assets/image/star.png";
import "../style/product.css";
import { getProducts } from "../services/admin-api-services/AdminService";

const Product = () => {
  const [products, setProducts] = useState([]);
  const { searchTerm } = useSearch();
  const scrollRef = useRef(null);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const loadProducts = useEffectEvent(async () => {
    try {
      const data = await getProducts();
      setProducts(data || []);
    } catch (error) {
      console.error("Failed to load products", error);
    }
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const filteredProducts = products.filter((product) =>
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
    <>
      <section>
        <div className="featured-collections">
          <article>
            <div className="featured-collection_head">
              <h1 className="featured-collection_title">
                Featured Collections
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

          <article>
            <div
              className="featured-collection_products-carousel"
              ref={scrollRef}
            >
              {filteredProducts.slice(0, 6).map((product) => (
                <div
                  className="featured-collection_products-card"
                  key={product._id}
                >
                  <img
                    src={badge}
                    alt=""
                    className="featured-collection_products-badge"
                  />

                  <button
                    className={isInWishlist(product) ? "wishlist-heart active" : "wishlist-heart"}
                    onClick={() => toggleWishlist(product)}
                    aria-label="Add to wishlist"
                  >
                    <FiHeart />
                  </button>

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
      <section className="brand-quote">
        <p>
          "It's an art. A craft. A science. At Fragranza, we're in the business of
          creating memories that last forever through our fragrances."
        </p>
      </section>
    </>
  );
};

export default Product;
