import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import { useWishlist } from "../Context/WishlistContext";
import { FiHeart } from "react-icons/fi";
import "../style/product.css";
import { getProductById } from "../services/admin-api-services/AdminService";

const Details = () => {

  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data || null);
      } catch (error) {
        console.error("Failed to load product details", error);
      }
    };

    loadProduct();
  }, [id]);

  if (!product) return <h2>Loading...</h2>;

  const salePrice = Math.round(product.salePrice || product.price || 0);
  const originalPrice = Math.round(product.price || product.salePrice || 0);
  const hasDiscount = product.salePrice && product.salePrice < product.price;

  return (
    <div className="details-page">
      <div className="details-wrapper">

        {/* LEFT */}
        <div className="details-left">

          <div className="thumbnail-column">
            <img src={product.image} alt="" />
            <img src={product.image} alt="" />
            <img src={product.image} alt="" />
          </div>

          <div className="image-and-buttons">

            <div className="main-image">
              <button
                className={isInWishlist(product) ? "wishlist-heart active" : "wishlist-heart"}
                onClick={() => toggleWishlist(product)}
                aria-label={isInWishlist(product) ? "Remove from wishlist" : "Add to wishlist"}
              >
                <FiHeart />
              </button>
              <img src={product.image} alt={product.title} />
            </div>

            <button
              className="buy-btn"
              onClick={() =>
                navigate(`/payment?productId=${encodeURIComponent(product._id)}&qty=${qty}`)
              }
            >
              Purchase Now
            </button>

            <div>
              <button
                className="cart-btn"
                onClick={() => addToCart(product, qty)}
              >
                Add to Cart
              </button>
            </div>

          </div>

        </div>

        {/* RIGHT */}
        <div className="details-right">

          <h2 className="product-title">{product.title}</h2>

          <p className="brand">
            {product.category?.title}
          </p>

          <div className="rating-row">
            ⭐ {product.rating?.rate}
            <span> | {product.rating?.count} Ratings</span>
          </div>

          <p className="stock">
            Hurry only few stocks left!
          </p>

          <div className="price-row">

            <div className="details-price-item">
              <span>Sale Price</span>
              <strong className="price-big">Rs {salePrice}</strong>
            </div>

            {hasDiscount && (
              <div className="details-price-item">
                <span>MRP</span>
                <del className="price-old">Rs {originalPrice}</del>
              </div>
            )}

          </div>

          <div className="qty-box">

            <button onClick={() => qty > 1 && setQty(qty - 1)}>
              -
            </button>

            <span>{qty}</span>

            <button onClick={() => setQty(qty + 1)}>
              +
            </button>

          </div>

          <div className="delivery">
            <h4>Delivery</h4>
            <p>Delivery by 28 Aug, Wednesday | Free</p>
          </div>

          <div className="description">
            <h4>Description</h4>
            <p>{product.description}</p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Details;
