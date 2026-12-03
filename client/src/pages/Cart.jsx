import "../style/cart.css";
import { useNavigate } from "react-router-dom";
import { useCart } from "../Context/CartContext";

const Cart = () => {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateCartItem } = useCart();

  const getItemId = (item) => item._id || item.id || item.productId;
  const goToCheckout = (items = []) => {
    const cartItemIds = items.map(getItemId).filter(Boolean).join(",");
    const query = cartItemIds
      ? `cartItemIds=${encodeURIComponent(cartItemIds)}`
      : "source=cart";

    navigate(`/payment?${query}`);
  };

  const getCurrentPrice = (item) => {
    if (item.salePrice) {
      return Math.round(item.salePrice);
    }

    return Math.round(item.price * 80);
  };

  const getOriginalPrice = (item) => {
    if (item.salePrice) {
      return Math.round(item.price);
    }

    return Math.round(item.price * 120);
  };

  const getDiscountPercent = (item) => {
    const currentPrice = getCurrentPrice(item);
    const originalPrice = getOriginalPrice(item);

    if (!originalPrice || originalPrice <= currentPrice) {
      return 0;
    }

    return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
  };

  const getStockAmount = (item) => {
    const stock = item.stockQuantity ?? item.quantity ?? item.productId?.quantity;
    const stockNumber = Number(stock);

    return Number.isFinite(stockNumber) ? stockNumber : null;
  };

  const getRemainingStock = (item) => {
    const stockAmount = getStockAmount(item);

    if (stockAmount === null) {
      return null;
    }

    return Math.max(stockAmount - (item.qty || 1), 0);
  };

  const isOverStock = (item) => {
    const stockAmount = getStockAmount(item);

    return stockAmount !== null && (item.qty || 1) > stockAmount;
  };

  const increaseQty = (item) => {
    const stockAmount = getStockAmount(item);
    const nextQty = (item.qty || 1) + 1;

    if (stockAmount !== null && nextQty > stockAmount) {
      return;
    }

    updateCartItem(getItemId(item), nextQty);
  };

  const decreaseQty = (item) => {
    if ((item.qty || 1) === 1) return;
    updateCartItem(getItemId(item), (item.qty || 1) - 1);
  };

  const handleShare = async (item) => {
    const shareData = {
      title: item.title,
      text: item.title,
      url: `${window.location.origin}/product/${getItemId(item)}`,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }

      if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareData.url);
      }
    } catch (error) {
      console.error("Share failed", error);
    }
  };

  if (!cartItems.length) {
    return (
      <div className="cart-page">
        <div className="cart-header">
          <h1>Cart</h1>
          <p>Home &gt; Cart</p>
        </div>

        <div className="cart-empty">
          <h2>Your cart is empty</h2>
          <button className="primary-cart-btn" onClick={() => navigate("/pshow")}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  const totalItems = cartItems.reduce((sum, item) => sum + (item.qty || 1), 0);
  const priceTotal = cartItems.reduce(
    (sum, item) => sum + getOriginalPrice(item) * (item.qty || 1),
    0
  );
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + getCurrentPrice(item) * (item.qty || 1),
    0
  );
  const discount = priceTotal - totalAmount;
  const hasStockIssue = cartItems.some(isOverStock);

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>Cart</h1>
        <p>Home &gt; Cart</p>
      </div>

      <div className="cart-layout">
        <div className="cart-items-column">
          {cartItems.map((item) => {
            const itemId = getItemId(item);
            const itemQty = item.qty || 1;
            const currentPrice = getCurrentPrice(item);
            const originalPrice = getOriginalPrice(item);
            const discountPercent = getDiscountPercent(item);
            const stockAmount = getStockAmount(item);
            const remainingStock = getRemainingStock(item);
            const overStock = isOverStock(item);
            const canIncrease = stockAmount === null || itemQty < stockAmount;

            return (
              <article key={itemId} className="cart-card">
                <div className="cart-card-image-wrap">
                  <img src={item.image} alt={item.title} className="cart-card-image" />
                </div>

                <div className="cart-card-content">
                  <h3>{item.title}</h3>

                  <p className="cart-stock">
                    {remainingStock === null
                      ? "Stock: Not available"
                      : overStock
                        ? `Only ${stockAmount} available`
                        : `Stock left: ${remainingStock}`}
                  </p>
                  {overStock && (
                    <p className="cart-stock-warning">
                      Reduce quantity to continue checkout.
                    </p>
                  )}

                  <div className="cart-qty-control">
                    <button
                      type="button"
                      onClick={() => decreaseQty(item)}
                      disabled={itemQty <= 1}
                    >
                      -
                    </button>
                    <span>{itemQty}</span>
                    <button
                      type="button"
                      onClick={() => increaseQty(item)}
                      disabled={!canIncrease}
                    >
                      +
                    </button>
                  </div>

                  <div className="cart-price-row">
                    <span className="cart-current-price">Rs {currentPrice * itemQty}</span>
                    <span className="cart-original-price">Rs {originalPrice * itemQty}</span>
                    {discountPercent > 0 && (
                      <span className="cart-discount">{discountPercent}% off</span>
                    )}
                  </div>

                  <div className="cart-actions">
                    <button
                      type="button"
                      className="cart-action-btn delete"
                      onClick={() => removeFromCart(itemId)}
                    >
                      Delete
                    </button>

                    <button
                      type="button"
                      className="cart-action-btn share"
                      onClick={() => handleShare(item)}
                    >
                      Share
                    </button>

                    <button
                      type="button"
                      className="cart-action-btn buy"
                      onClick={() => goToCheckout([{ ...item, qty: itemQty }])}
                      disabled={overStock}
                    >
                      Buy
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <aside className="cart-summary-panel">
          <div className="cart-summary-card">
            <h2>Check Out</h2>

            <div className="cart-summary-row">
              <span>Price ({totalItems} item)</span>
              <strong>Rs {priceTotal}</strong>
            </div>

            <div className="cart-summary-row">
              <span>Discount</span>
              <strong>Rs {discount}</strong>
            </div>

            <div className="cart-summary-row">
              <span>Delivery Charge</span>
              <strong className="free-text">Free</strong>
            </div>

            <div className="cart-summary-row total">
              <span>Total Amount</span>
              <strong>Rs {totalAmount}</strong>
            </div>
          </div>

          <button
            type="button"
            className="primary-cart-btn"
            onClick={() => goToCheckout(cartItems)}
            disabled={hasStockIssue}
          >
            Proceed to Buy
          </button>

          <p className="cart-note">
            Safe and Secure Payments. Easy returns. 100% Authentic products.
          </p>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
