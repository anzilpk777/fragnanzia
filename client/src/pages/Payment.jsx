import React, { useEffect, useMemo, useState } from "react";
import Swal from "sweetalert2";
import { useNavigate, useSearchParams } from "react-router-dom";
import "../style/Payment.css";
import gpay from "../assets/image/gpay.png";
import { useCart } from "../Context/CartContext";
import { getAuthUserId } from "../utils/authSession";
import { getProductById } from "../services/admin-api-services/AdminService";
import { createOrder, getAddressesByUserId, getCartByUserId } from "../services/user-api-service/UserService";
const PAYMENT_METHODS = [
  { label: "Google Pay", icon: "image" },
  { label: "Cash on delivery (cash/UPI)", icon: "Cash" },
  { label: "Paytm/Phone Pay/Amazon Pay etc", icon: "UPI" },
  { label: "Credit/Debit card", icon: "Card" },
  { label: "Net Banking", icon: "Bank" },
];

const getUserId = () => getAuthUserId();
const getProductId = (item) => item.productId || item._id || item.id;
const getCartItemId = (item) => item._id || item.id;
const getPrice = (item) => Math.round(item.salePrice || item.price * 80);
const getOldPrice = (price) => Math.round(price * 2.2);

const getCheckoutSummary = (items) => {
  const totalItems = items.reduce((total, item) => total + (item.qty || 1), 0);
  const totalAmount = items.reduce(
    (total, item) => total + getPrice(item) * (item.qty || 1),
    0
  );
  const originalPrice = Math.round(totalAmount * 2.2);

  return {
    totalItems,
    totalAmount,
    originalPrice,
    discount: originalPrice - totalAmount,
  };
};

const Payment = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { refreshCart } = useCart();

  const userId = getUserId();
  const productId = searchParams.get("productId");
  const qty = Number(searchParams.get("qty")) > 0 ? Number(searchParams.get("qty")) : 1;
  const cartItemIdParam = searchParams.get("cartItemIds") || "";
  const cartItemIds = cartItemIdParam
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
  const isCartCheckout = searchParams.get("source") === "cart" || cartItemIds.length > 0;

  const [product, setProduct] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [isCheckoutLoading, setIsCheckoutLoading] = useState(true);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [isAddressLoading, setIsAddressLoading] = useState(true);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showOtherAddresses, setShowOtherAddresses] = useState(false);

  useEffect(() => {
    const loadCheckoutItems = async () => {
      setIsCheckoutLoading(true);

      try {
        if (!userId) {
          setProduct(null);
          setCartItems([]);
          return;
        }

        if (isCartCheckout) {
          let savedCartItems = await getCartByUserId(userId);
          savedCartItems = Array.isArray(savedCartItems) ? savedCartItems : [];

          if (cartItemIds.length > 0) {
            savedCartItems = savedCartItems.filter((item) =>
              cartItemIds.includes(getCartItemId(item))
            );
          }

          setCartItems(savedCartItems);
          setProduct(null);
          return;
        }

        if (productId) {
          const res = await getProductById(productId);
          setProduct(res || null);
          setCartItems([]);
          return;
        }

        setProduct(null);
        setCartItems([]);
      } catch (error) {
        console.error("Error loading checkout details", error);
        setProduct(null);
        setCartItems([]);
      } finally {
        setIsCheckoutLoading(false);
      }
    };

    loadCheckoutItems();
  }, [cartItemIdParam, isCartCheckout, productId, userId]);

  useEffect(() => {
    const loadAddresses = async () => {
      if (!userId) {
        setAddresses([]);
        setSelectedAddressId("");
        setIsAddressLoading(false);
        return;
      }

      setIsAddressLoading(true);

      try {
        let savedAddresses = await getAddressesByUserId(userId);
        savedAddresses = Array.isArray(savedAddresses) ? savedAddresses : [];

        const defaultAddress = savedAddresses.find((address) => address.isDefault);

        setAddresses(savedAddresses);
        setSelectedAddressId(defaultAddress?._id || savedAddresses[0]?._id || "");
      } catch (error) {
        console.error("Error loading addresses", error);
        setAddresses([]);
      } finally {
        setIsAddressLoading(false);
      }
    };

    loadAddresses();
  }, [userId]);

  const checkoutItems = useMemo(() => {
    if (isCartCheckout) return cartItems;
    if (product) return [{ ...product, qty }];
    return [];
  }, [cartItems, isCartCheckout, product, qty]);

  const summary = useMemo(() => getCheckoutSummary(checkoutItems), [checkoutItems]);
  const selectedAddress = addresses.find((address) => address._id === selectedAddressId);

  const placeOrder = async () => {
    if (!userId) {
      Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Please login before placing an order.",
      });
      navigate("/login");
      return;
    }

    if (!selectedAddress) {
      Swal.fire({
        icon: "warning",
        title: "Address Required",
        text: "Please select or add a delivery address before payment.",
      });
      return;
    }

    setIsPlacingOrder(true);

    try {
      await createOrder({
        userId,
        items: checkoutItems.map((item) => ({
          productId: getProductId(item),
          title: item.title,
          price: item.price,
          salePrice: item.salePrice,
          image: item.image,
          qty: item.qty || 1,
        })),
        address: selectedAddress,
        totalItems: summary.totalItems,
        totalAmount: summary.totalAmount,
        paymentMethod: "Google Pay",
      });

      await refreshCart();
      setShowSuccess(true);
    } catch (error) {
      const message = error?.response?.data?.message || error?.message || "Could not place order";
      Swal.fire({
        icon: "error",
        title: "Order Failed",
        text: message,
      });
    } finally {
      setIsPlacingOrder(false);
    }
  };

  const goToOrders = () => {
    navigate("/profile?tab=orders");
  };

  if (!userId) {
    return <h2>Please login to continue payment.</h2>;
  }

  if (isCheckoutLoading || (!isCartCheckout && productId && !product)) {
    return <h2>Loading payment details...</h2>;
  }

  if (checkoutItems.length === 0) {
    return <h2>No product selected for payment.</h2>;
  }

  return (
    <div className="payment-page">
      <div className="payment-left">
        {isCartCheckout ? (
          <CartSummary items={checkoutItems} />
        ) : (
          <ProductSummary product={product} qty={qty} />
        )}

        <AddressSection
          addresses={addresses}
          isLoading={isAddressLoading}
          selectedAddress={selectedAddress}
          selectedAddressId={selectedAddressId}
          onSelectAddress={setSelectedAddressId}
          onManageAddress={() => navigate("/profile?tab=address")}
          showOtherAddresses={showOtherAddresses}
          onToggleOtherAddresses={setShowOtherAddresses}
        />
      </div>

      <div className="payment-right">
        <PriceDetails summary={summary} />

        <div className="payment-methods">
          <h3>Payment Methods</h3>

          {PAYMENT_METHODS.map((method, index) => (
            <div className="method" key={method.label}>
              <div className="method-left">
                {method.icon === "image" ? (
                  <img src={gpay} alt="gpay" />
                ) : (
                  <span className="icon">{method.icon}</span>
                )}
                <span>{method.label}</span>
              </div>
              <input type="radio" name="pay" defaultChecked={index === 0} />
            </div>
          ))}

          <button
            className="pay-btn"
            onClick={placeOrder}
            disabled={!selectedAddress || isPlacingOrder}
          >
            {isPlacingOrder ? "Placing Order..." : "Pay Now"}
          </button>
        </div>
      </div>

      {showSuccess && (
        <div className="success-overlay">
          <div className="success-toast">
            <div className="toast-icon">
              <svg viewBox="0 0 24 24">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>

            <h2>Thank You for Ordering!</h2>
            <p>
              Your order has been successfully placed.
              <br />
              We&apos;re preparing it for shipment
            </p>

            <div className="toast-actions">
              <button className="toast-btn outline" onClick={() => navigate("/home")}>
                Back to Home
              </button>
              <button className="toast-btn solid" onClick={goToOrders}>
                Track Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const CartSummary = ({ items }) => (
  <div className="product-summary multi-product-summary">
    {items.map((item) => {
      const price = getPrice(item);
      const oldPrice = getOldPrice(price);

      return (
        <div key={getProductId(item)} className="cart-product-row">
          <div className="product-summary-item">
            <img src={item.image} alt={item.title} />
            <div>
              <h3>{item.title}</h3>
              <p>Quantity: {item.qty}</p>
              <div className="price-row">
                <span className="price">Rs {price * item.qty}</span>
                <span className="old">Rs {oldPrice * item.qty}</span>
              </div>
            </div>
          </div>
        </div>
      );
    })}
  </div>
);

const ProductSummary = ({ product, qty }) => {
  const price = getPrice(product);

  return (
    <div className="product-summary">
      <img src={product.image} alt={product.title} />

      <div className="summary-info">
        <h3>{product.title}</h3>
        <p>Rating: {product.rating?.rate} | {product.rating?.count} Ratings</p>
        <p className="qty">Quantity: {qty}</p>

        <div className="price-row">
          <span className="price">Rs {price}</span>
          <span className="old">Rs {getOldPrice(price)}</span>
          <span className="off">61% off</span>
        </div>

        <p className="delivery">
          Delivered by August 29 | <span>Free Delivery</span>
        </p>
        <p className="return">7 day return policy</p>
      </div>
    </div>
  );
};

const AddressSection = ({
  addresses,
  isLoading,
  selectedAddress,
  selectedAddressId,
  onSelectAddress,
  onManageAddress,
  showOtherAddresses,
  onToggleOtherAddresses,
}) => {
  const defaultAddress = addresses.find((address) => address.isDefault);
  const otherAddresses = addresses.filter((address) => !address.isDefault);
  const hasMultipleAddresses = addresses.length > 1;

  return (
    <div className="address-box">
      <div className="address-header-row">
        <h3>Personal Details</h3>
        <button type="button" className="change-address-btn" onClick={onManageAddress}>
          Manage Address
        </button>
      </div>

      {isLoading && <p className="address-status">Loading saved addresses...</p>}

      {!isLoading && addresses.length === 0 && (
        <div className="address-empty">
          <p>No saved address found. Add one in your profile to continue.</p>
          <button type="button" className="address-add-btn" onClick={onManageAddress}>
            Add Address
          </button>
        </div>
      )}

      {!isLoading && addresses.length > 0 && (
        <div className="address-list">
          {defaultAddress && (
            <AddressCard
              address={defaultAddress}
              isSelected={selectedAddressId === defaultAddress._id}
              onSelect={() => onSelectAddress(defaultAddress._id)}
            />
          )}

          {hasMultipleAddresses && (
            <button
              type="button"
              className="other-address-toggle"
              onClick={() => onToggleOtherAddresses(!showOtherAddresses)}
            >
              {showOtherAddresses ? "Hide Other Addresses" : "Other Address"}
            </button>
          )}

          {showOtherAddresses && otherAddresses.length > 0 && (
            <div className="other-addresses-list">
              {otherAddresses.map((address) => (
                <AddressCard
                  key={address._id}
                  address={address}
                  isSelected={selectedAddressId === address._id}
                  onSelect={() => onSelectAddress(address._id)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {selectedAddress && (
        <div className="selected-address-preview">
          <h4>Delivering To</h4>
          <p>{selectedAddress.fullName || selectedAddress.name}</p>
          <p>{selectedAddress.phone}</p>
          <p>
            {selectedAddress.street || selectedAddress.address}, {selectedAddress.city}, {selectedAddress.state} -{" "}
            {selectedAddress.zip || selectedAddress.pincode}
            {selectedAddress.country ? `, ${selectedAddress.country}` : ""}
          </p>
        </div>
      )}
    </div>
  );
};

const AddressCard = ({ address, isSelected, onSelect }) => (
  <label className={isSelected ? "payment-address-card selected" : "payment-address-card"}>
    <div className="payment-address-top">
      <input type="radio" name="selectedAddress" checked={isSelected} onChange={onSelect} />
      <div>
        <h4>{address.fullName || address.name}</h4>
        <p>{address.phone}</p>
      </div>
    </div>

    <p>
      {address.street || address.address}, {address.city}, {address.state} - {address.zip || address.pincode}
      {address.country ? `, ${address.country}` : ""}
    </p>
    {address.isDefault && <p className="address-meta">Default address</p>}
  </label>
);

const PriceDetails = ({ summary }) => (
  <div className="price-details">
    <h3>Price Details</h3>

    <div className="row">
      <span>Price ({summary.totalItems} item)</span>
      <span>Rs {summary.originalPrice}</span>
    </div>

    <div className="row">
      <span>Discount</span>
      <span className="green">- Rs {summary.discount}</span>
    </div>

    <div className="row">
      <span>Delivery Charge</span>
      <span className="green">Free</span>
    </div>

    <hr />

    <div className="row total">
      <span>Total Amount</span>
      <span>Rs {summary.totalAmount}</span>
    </div>
  </div>
);

export default Payment;
