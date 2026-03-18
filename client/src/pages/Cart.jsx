import { useCart } from "../Context/CartContext";
import "../style/cart.css";
import { useNavigate } from "react-router-dom";


const Cart = () => {
  // ✅ Hook is called ONLY here (correct)
  const { cartItems, removeFromCart } = useCart();
  const navigate = useNavigate();

  if (!cartItems || cartItems.length === 0) {
    return <h2 className="empty-cart">Your cart is empty</h2>;
  }

  const totalItems = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const originalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * 2.2 * item.qty,
    0
  );

  const discount = originalPrice - totalPrice;

  return (
    <div className="cart-page">
      <div className="cart-layout">
        <div className="cart-left">
          {cartItems.map((item) => {
            const oldPrice = Math.round(item.price * 2.2);

            return (
              <div className="cart-item-card" key={item.id}>
                <img src={item.image} alt={item.title} />

                <div className="item-info">
                  <h4>{item.title}</h4>

                  <div className="qty-box">
                    <button>-</button>
                    <span>{item.qty}</span>
                    <button>+</button>
                  </div>

                  <div className="price-row">
                    <span className="price-now">
                      Rs {item.price * item.qty}
                    </span>
                    <span className="price-old">
                      Rs {oldPrice * item.qty}
                    </span>
                  </div>

                  <div className="action-buttons">
                    {/* ✅ ONE delete button per item */}
                    <button
                      className="btn delete"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Delete
                    </button>

                    <button className="btn share">Share</button>
                    <button
                      className="btn buy"
                      onClick={() =>
                        navigate("/payment", {
                          state: {
                            productId: item.id,
                            qty: item.qty,
                          },
                        })
                      }
                    >
                      Buy
                    </button>

                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="cart-right">
          <h3>Check Out</h3>

          <div className="summary-row">
            <span>Price ({totalItems} items)</span>
            <span>Rs {Math.round(originalPrice)}</span>
          </div>

          <div className="summary-row">
            <span>Discount</span>
            <span>- Rs {Math.round(discount)}</span>
          </div>

          <div className="summary-row total">
            <span>Total Amount</span>
            <span>Rs {Math.round(totalPrice)}</span>
          </div>

          <button className="checkout-btn">Proceed to Buy</button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
