import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiHeart, FiTrash2 } from "react-icons/fi";
import { useCart } from "../Context/CartContext";
import { useWishlist } from "../Context/WishlistContext";
import "../style/wishlist.css";

const getProductId = (product) => product?._id || product?.id || product?.productId;
const getPrice = (product) => Math.round(product?.salePrice || product?.price || 0);

const Wishlist = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { wishlistItems, removeFromWishlist } = useWishlist();

  return (
    <section className="wishlist-page">
      <div className="wishlist-header">
        <div>
          <h1>Wishlist</h1>
          <p>Home &gt; Wishlist</p>
        </div>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="wishlist-empty">
          <FiHeart />
          <h2>Your wishlist is empty</h2>
          <p>Tap the heart on a product to save it here.</p>
          <button onClick={() => navigate("/pshow")}>Browse Products</button>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlistItems.map((product) => {
            const productId = getProductId(product);

            return (
              <div className="wishlist-card" key={productId}>
                <button
                  className="wishlist-remove"
                  onClick={() => removeFromWishlist(productId)}
                  aria-label="Remove from wishlist"
                >
                  <FiTrash2 />
                </button>

                <Link to={`/product/${productId}`} className="wishlist-image">
                  <img src={product.image} alt={product.title} />
                </Link>

                <h2>{product.title}</h2>
                <p className="wishlist-category">{product.category?.title}</p>

                <div className="wishlist-price-row">
                  <span>Rs {getPrice(product)}</span>
                  {product.price && product.salePrice && (
                    <del>Rs {Math.round(product.price)}</del>
                  )}
                </div>

                <button
                  className="wishlist-cart-btn"
                  onClick={() => {
                    addToCart(product, 1);
                    navigate("/cart");
                  }}
                >
                  Add to Cart
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default Wishlist;
