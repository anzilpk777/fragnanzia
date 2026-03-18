import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import "../style/payment.css";
import gpay from '../assets/image/gpay.png'
import { useNavigate } from "react-router-dom";

const Payment = () => {
    const { state } = useLocation();
    const { productId, qty } = state || {};
    const navigate = useNavigate();
    const [showSuccess, setShowSuccess] = useState(false);

    const [product, setProduct] = useState(null);

    useEffect(() => {
        if (!productId) return;

        fetch(`https://fakestoreapi.com/products/${productId}`)
            .then(res => res.json())
            .then(data => setProduct(data))
            .catch(err => console.error(err));
    }, [productId]);

    if (!product) return <h2>Loading payment details...</h2>;

    /* PRICE CALCULATION */
    const price = Math.round(product.price * 80); // INR
    const originalPrice = Math.round(price * 2.2);
    const discount = originalPrice - price;
    const totalAmount = price * qty;

    return (
        <div className="payment-page">

            {/* LEFT SIDE */}
            <div className="payment-left">

                {/* PRODUCT DETAILS */}
                <div className="product-summary">
                    <img src={product.image} alt={product.title} />

                    <div className="summary-info">
                        <h3>{product.title}</h3>
                        <p>⭐ {product.rating?.rate} | {product.rating?.count} Ratings</p>

                        <p className="qty">Quantity: {qty}</p>

                        <div className="price-row">
                            <span className="price">Rs {price}</span>
                            <span className="old">Rs {originalPrice}</span>
                            <span className="off">61% off</span>
                        </div>

                        <p className="delivery">
                            Delivered by August 29 | <span>Free Delivery</span>
                        </p>

                        <p className="return">7 day return policy</p>
                    </div>
                </div>

                {/* ADDRESS */}
                <div className="address-box">
                    <h3>Personal Details</h3>

                    <div className="address-card">
                        <h4>Rohan Jaison</h4>
                        <p>
                            Apartment No.104, Emerald Heights <br />
                            Opposite Lulu Mall, Edapally <br />
                            Kochi, Kerala 682024
                        </p>
                        <p>+91 9876543210</p>
                    </div>
                </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="payment-right">

                {/* PRICE DETAILS */}
                <div className="price-details">
                    <h3>Price Details</h3>

                    <div className="row">
                        <span>Price ({qty} item)</span>
                        <span>Rs {originalPrice * qty}</span>
                    </div>

                    <div className="row">
                        <span>Discount</span>
                        <span className="green">- Rs {discount * qty}</span>
                    </div>

                    <div className="row">
                        <span>Delivery Charge</span>
                        <span className="green">Free</span>
                    </div>

                    <hr />

                    <div className="row total">
                        <span>Total Amount</span>
                        <span>Rs {totalAmount}</span>
                    </div>
                </div>

                {/* PAYMENT METHODS */}
                <div className="payment-methods">
                    <h3>Payment Methods</h3>

                    <div className="method">
                        <div className="method-left">
                            <img
                                src={gpay}
                                alt="gpay"
                            />
                            <span>Google Pay</span>
                        </div>
                        <input type="radio" name="pay" defaultChecked />
                    </div>

                    <div className="method">
                        <div className="method-left">
                            <span className="icon">💵</span>
                            <span>Cash on delivery (cash/UPI)</span>
                        </div>
                        <input type="radio" name="pay" />
                    </div>

                    <div className="method">
                        <div className="method-left">
                            <span className="icon">💳</span>
                            <span>Paytm/Phone Pay/Amazon Pay etc</span>
                        </div>
                        <input type="radio" name="pay" />
                    </div>

                    <div className="method">
                        <div className="method-left">
                            <span className="icon">💳</span>
                            <span>Credit/Debit card</span>
                        </div>
                        <input type="radio" name="pay" />
                    </div>

                    <div className="method">
                        <div className="method-left">
                            <span className="icon">🏦</span>
                            <span>Net Banking</span>
                        </div>
                        <input type="radio" name="pay" />
                    </div>

                    <button
                        className="pay-btn"
                        onClick={() => setShowSuccess(true)}
                    >
                        Pay Now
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
                            Your order has been successfully placed.<br />
                            We're preparing it for shipment
                        </p>

                        <div className="toast-actions">
                            <button
                                className="toast-btn outline"
                                onClick={() => navigate("/")}
                            >
                                Back to Home
                            </button>

                            <button
                                className="toast-btn solid"
                                onClick={() => alert("Order tracking coming soon")}
                            >
                                Track Order
                            </button>
                        </div>
                    </div>
                </div>
            )}



        </div>

    );
};

export default Payment;
