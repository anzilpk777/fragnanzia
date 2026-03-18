import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import "../style/product.css";

const Details = () => {

  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {

    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => {

        const selectedProduct = data.find(p => p._id === id);

        setProduct(selectedProduct);

      })


  }, [id]);

  if (!product) return <h2>Loading...</h2>;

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
              <img src={product.image} alt={product.title} />
            </div>

            <button
              className="buy-btn"
              onClick={() =>
                navigate("/payment", {
                  state: {
                    productId: product._id,
                    qty
                  }
                })
              }
            >
              Purchase Now
            </button>

            <div>
              <button
                className="cart-btn"
                onClick={() => {
                  addToCart(product, qty);
                  navigate("/cart");
                }}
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

            <span className="price-big">
              Rs {Math.round(product.price)}
            </span>

            <span className="price-old">
              Rs {Math.round(product.salePrice)}
            </span>

            {/* <span className="discount">
              61% off
            </span> */}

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