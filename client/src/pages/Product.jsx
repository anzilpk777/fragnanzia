import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useSearch } from "../Context/SearchContext";
import { useNavigate } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import { useWishlist } from "../Context/WishlistContext";
import { FiHeart } from "react-icons/fi";
import arrowRight from "../assets/image/right.png";
import arrowLeft from "../assets/image/left.png";
import badge from "../assets/image/star.png";
import "../style/product.css";

const Product = () => {
  const [products, setProducts] = useState([]);
  const { searchTerm } = useSearch();
  const scrollRef = useRef(null);
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

          {/* HEADER */}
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
                      <h1 className="featured-collection_products-price-new">
                        Rs {Math.round(product.price * 80)}
                      </h1>
                      <h1 className="featured-collection_products-price-old">
                        Rs {Math.round(product.price * 120)}
                      </h1>
                    </div>
                  </div>

                  <button
                    className="featured-collection_products-button"
                    onClick={() => {
                      addToCart(product, 1);
                      navigate("/cart");
                    }}
                  >
                    Add to Cart
                  </button>


                </div>
              ))}
            </div>
          </article>

        </div>
      </section>
      <section class="brand-quote">
        <p>
          "It's an art. A craft. A science. At Fragranza, we're in the business of
          creating memories that last forever through our fragrances."
        </p>
      </section>
    </>
  );
};

export default Product;
