import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../style/pshow.css";
import "../style/product.css";
import badge from "../assets/image/star.png";
import { useNavigate } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import { useWishlist } from "../Context/WishlistContext";
import { FiHeart } from "react-icons/fi";

const Pshow = () => {

  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [qty] = useState(1);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <section className="pshow-page">

      {/* HEADER */}
      <div className="pshow-header">
        <div>
          <h1 className="pshow-title">All Products</h1>
          <p className="pshow-breadcrumb">Home &gt; Products</p>
        </div>
      </div>

      {/* PRODUCTS GRID */}
      <div className="pshow-grid">

        {products.map(product => (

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

                <h1 className="featured-collection_products-price-new">
                  Rs {Math.round(product.salePrice)}
                </h1>

                <h1 className="featured-collection_products-price-old">
                  Rs {Math.round(product.price)}
                </h1>

              </div>

            </div>

            <button
              className="featured-collection_products-button"
              onClick={() => {
                addToCart(product, qty);
                navigate("/cart");
              }}
            >
              Add to Cart
            </button>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Pshow;
