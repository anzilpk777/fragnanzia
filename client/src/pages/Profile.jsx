import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import "../style/profile.css";
import { FaEyeSlash } from "react-icons/fa";
import { useSearchParams } from "react-router-dom";
import { getAuthUserId } from "../utils/authSession";
import {
    createAddress,
    deleteAddress,
    getAddressesByUserId,
    getOrdersByUserId,
    getProfile,
    setDefaultAddress,
    updateAddress,
    updateProfile,
    cancelOrder,
    returnOrder,
} from "../services/user-api-service/UserService";

const emptyAddressForm = {
    type: "Home",
    name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    landmark: "",
    pincode: "",
    altPhone: ""
};

const Profile = () => {

    const user = getAuthUserId();
    const [searchParams, setSearchParams] = useSearchParams();

    const [activeTab, setActiveTab] = useState(searchParams.get("tab") || "profile");
    const [isEditing, setIsEditing] = useState(false);
    const [showAddressForm, setShowAddressForm] = useState(false);
    const [editingAddressId, setEditingAddressId] = useState(null);

    const [profile, setProfile] = useState({
        name: "",
        email: "",
        phone: "",
        dob: "",
        gender: "",
        password: ""
    });

    const [addresses, setAddresses] = useState([]);
    const [orders, setOrders] = useState([]);
    const [ordersLoading, setOrdersLoading] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [addressForm, setAddressForm] = useState(emptyAddressForm);
    const [actionLoading, setActionLoading] = useState(false);

    /* Fetch profile + address */

    useEffect(() => {

        if (!user) return;

        fetchProfile();
        fetchAddress();
        fetchOrders();

    }, [user]);

    useEffect(() => {

        const tab = searchParams.get("tab");

        if (tab === "profile" || tab === "address" || tab === "orders") {
            setActiveTab(tab);
        }

    }, [searchParams]);

    const fetchProfile = async () => {

        try {

            const res = await getProfile(user);

            if (res) {
                setProfile(res);
            }

        } catch (error) {

            console.log(error);

        }

    };

    const fetchAddress = async () => {

        try {

            const res = await getAddressesByUserId(user);

            setAddresses(Array.isArray(res) ? res : []);

        } catch (error) {

            console.log("Error loading address");

        }

    };

    const fetchOrders = async () => {

        setOrdersLoading(true);

        try {

            const res = await getOrdersByUserId(user);

            setOrders(Array.isArray(res) ? res : []);

        } catch (error) {

            console.log("Error loading orders");
            setOrders([]);

        } finally {

            setOrdersLoading(false);

        }

    };

    const changeTab = (tab) => {

        setActiveTab(tab);
        setSearchParams(tab === "profile" ? {} : { tab });

        if (tab === "orders") {
            fetchOrders();
        }

    };

    /* Profile input change */

    const handleChange = (e) => {

        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });

    };

    /* Save profile */

    const handleSave = async () => {

        try {

            const res = await updateProfile(user, profile);

            if (res?.data) {
                setProfile(res.data);
            } else if (res) {
                setProfile(res);
            }

            setIsEditing(false);

        } catch (error) {

            Swal.fire({
                icon: "error",
                title: "Profile Update Failed",
                text: error?.response?.data?.message || "Profile update failed",
            });

        }

    };

    /* Address input change */

    const handleAddressChange = (e) => {

        setAddressForm({
            ...addressForm,
            [e.target.name]: e.target.value
        });

    };

    const resetAddressForm = () => {

        setAddressForm(emptyAddressForm);
        setEditingAddressId(null);

    };

    const openAddressForm = () => {

        resetAddressForm();
        setShowAddressForm(true);

    };

    const handleAddressType = (type) => {

        setAddressForm({
            ...addressForm,
            type
        });

    };

    /* Save address */

    const handleSaveAddress = async () => {

        try {

            const payload = {
                userId: user,
                ...addressForm
            };

            if (editingAddressId) {
                await updateAddress(editingAddressId, payload);
            } else {
                await createAddress(payload);
            }

            setShowAddressForm(false);
            resetAddressForm();
            fetchAddress();

        } catch (error) {

            Swal.fire({
                icon: "error",
                title: "Address Save Failed",
                text: error?.response?.data?.message || "Address save failed",
            });

        }

    };

    const handleEditAddress = (addr) => {

        setEditingAddressId(addr._id);
        setAddressForm({
            type: addr.type || "Home",
            name: addr.fullName || addr.name || "",
            phone: addr.phone || "",
            address: addr.street || addr.address || "",
            city: addr.city || "",
            state: addr.state || "",
            landmark: addr.landmark || "",
            pincode: addr.zip || addr.pincode || "",
            altPhone: addr.altPhone || ""
        });
        setShowAddressForm(true);

    };

    const handleDeleteAddress = async (addressId) => {

        try {

            await deleteAddress(addressId);
            fetchAddress();

        } catch (error) {

            Swal.fire({
                icon: "error",
                title: "Address Delete Failed",
                text: error?.response?.data?.message || "Address delete failed",
            });

        }

    };

    const handleSetDefaultAddress = async (addressId) => {

        try {

            await setDefaultAddress(addressId);
            fetchAddress();

        } catch (error) {

            Swal.fire({
                icon: "error",
                title: "Default Address Failed",
                text: error?.response?.data?.message || "Default address update failed",
            });

        }

    };

    const getOrderItems = (order) => {

        if (!order) return [];

        if (Array.isArray(order.orderItems)) return order.orderItems;

        if (order.orderItems) return [order.orderItems];

        return order.items || [];

    };

    const getOrderStatus = (order) => order?.deliveryStatus || order?.status || "Pending";

    const handleCancelOrder = async (orderId) => {
        try {
            const result = await Swal.fire({
                title: "Cancel Order?",
                text: "Are you sure you want to cancel this order?",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#d33",
                cancelButtonColor: "#3085d6",
                confirmButtonText: "Yes, Cancel Order"
            });

            if (result.isConfirmed) {
                setActionLoading(true);
                await cancelOrder(orderId);
                setSelectedOrder(null);
                fetchOrders();
                Swal.fire({
                    icon: "success",
                    title: "Order Cancelled",
                    text: "Your order has been cancelled successfully.",
                });
            }
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Cancellation Failed",
                text: error?.response?.data?.message || "Failed to cancel order",
            });
        } finally {
            setActionLoading(false);
        }
    };

    const handleReturnOrder = async (orderId) => {
        try {
            const { value: returnReason } = await Swal.fire({
                title: "Return Order",
                text: "Please select a reason for returning this order:",
                icon: "question",
                input: "select",
                inputOptions: {
                    "Damaged Product": "Damaged Product",
                    "Wrong Item Received": "Wrong Item Received",
                    "Defective Product": "Defective Product",
                    "Item Not as Described": "Item Not as Described",
                    "Size/Color Mismatch": "Size/Color Mismatch",
                    "Other": "Other"
                },
                inputPlaceholder: "Select a reason",
                showCancelButton: true,
                confirmButtonColor: "#0b3c49",
                cancelButtonColor: "#757575",
                confirmButtonText: "Return Order",
                inputValidator: (value) => {
                    return new Promise((resolve) => {
                        if (value) {
                            resolve();
                        } else {
                            resolve("You need to select a reason for returning the order.");
                        }
                    });
                }
            });

            if (returnReason) {
                setActionLoading(true);
                await returnOrder(orderId, returnReason);
                setSelectedOrder(null);
                fetchOrders();
                Swal.fire({
                    icon: "success",
                    title: "Return Initiated",
                    text: "Your return request has been initiated successfully.",
                });
            }
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Return Failed",
                text: error?.response?.data?.message || "Failed to initiate return",
            });
        } finally {
            setActionLoading(false);
        }
    };

    const getAddressLine = (address) => {

        if (!address) return "Address not available";

        const name = address.fullName || address.name;
        const phone = address.phone;
        const street = address.street || address.address;
        const city = address.city;
        const state = address.state;
        const pin = address.zip || address.pincode;

        return [name, phone, street, city, state, pin].filter(Boolean).join(", ");

    };

    const trackerSteps = ["Pending", "Processing", "Shipped", "Out for Delivery", "Delivered"];

    const getTrackerIndex = (status) => {

        const index = trackerSteps.indexOf(status);

        return index >= 0 ? index : 0;

    };

    return (

        <div className="profile-page">

            <h1 className="page-title">Profile</h1>

            <p className="breadcrumb">
                Home &gt; {activeTab === "profile" ? "Profile" : activeTab === "address" ? "Address" : "My Orders"}
            </p>

            <div className="tabs">

                <button
                    className={activeTab === "profile" ? "tab active" : "tab"}
                    onClick={() => changeTab("profile")}
                >
                    Profile
                </button>

                <button
                    className={activeTab === "address" ? "tab active" : "tab"}
                    onClick={() => changeTab("address")}
                >
                    Address
                </button>

                <button
                    className={activeTab === "orders" ? "tab active" : "tab"}
                    onClick={() => changeTab("orders")}
                >
                    My Orders
                </button>

            </div>

            {/* PROFILE */}

            {activeTab === "profile" && (

                <div className="profile-form">

                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            name="name"
                            value={profile?.name || ""}
                            onChange={handleChange}
                            disabled={!isEditing}
                        />
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            name="email"
                            value={profile?.email || ""}
                            onChange={handleChange}
                            disabled={!isEditing}
                        />
                    </div>

                    <div className="form-group">
                        <label>Phone Number</label>
                        <input
                            name="phone"
                            value={profile?.phone || ""}
                            onChange={handleChange}
                            disabled={!isEditing}
                        />
                    </div>

                    <div className="form-group">
                        <label>Date of Birth</label>
                        <input
                            name="dob"
                            value={profile?.dob || ""}
                            onChange={handleChange}
                            disabled={!isEditing}
                        />
                    </div>

                    <div className="form-group">
                        <label>Gender</label>
                        <input
                            name="gender"
                            value={profile?.gender || ""}
                            onChange={handleChange}
                            disabled={!isEditing}
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>

                        <div className="password-wrapper">
                            <input
                                type="password"
                                name="password"
                                value={profile?.password || ""}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                            <FaEyeSlash className="eye-icon" />
                        </div>

                    </div>

                    <div className="edit-btn-container">

                        {!isEditing ? (

                            <button
                                className="edit-btn"
                                onClick={() => setIsEditing(true)}
                            >
                                Edit
                            </button>

                        ) : (

                            <button
                                className="save-btn"
                                onClick={handleSave}
                            >
                                Save
                            </button>

                        )}

                    </div>

                </div>

            )}

            {/* ADDRESS PAGE */}

            {activeTab === "address" && (

                <div className="address-page">

                    <div className="address-header">
                        <button
                            className="add-address-btn"
                            onClick={openAddressForm}
                        >
                            Add Address
                        </button>
                    </div>

                    {addresses.length === 0 ? (
                        <div className="address-empty">
                            <p>No saved address found.</p>
                        </div>
                    ) : (
                        <div className="address-grid-container">
                            {addresses.map((addr) => (

                                <div className={addr.isDefault ? "address-card default" : "address-card"} key={addr._id}>

                                    <div className="address-card-top">
                                        <h4>Address</h4>
                                        <span className="address-tag">{addr.type || "Home"}</span>
                                    </div>

                                    <p className="name">{addr.fullName || addr.name}</p>

                                    <p className="address-text">
                                        {addr.street || addr.address}, {addr.city}, {addr.state} - {addr.zip || addr.pincode}
                                    </p>

                                    <p className="phone">{addr.phone}</p>

                                    <div className="address-actions">
                                        <button
                                            className="default-address-btn"
                                            onClick={() => handleSetDefaultAddress(addr._id)}
                                            disabled={addr.isDefault}
                                        >
                                            {addr.isDefault ? "Default" : "Set Default"}
                                        </button>
                                        <button
                                            className="edit-address-btn"
                                            onClick={() => handleEditAddress(addr)}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            className="delete-address-btn"
                                            onClick={() => handleDeleteAddress(addr._id)}
                                        >
                                            Delete
                                        </button>
                                    </div>

                                </div>

                            ))}
                        </div>
                    )}

                </div>

            )}

            {/* ORDERS PAGE */}

            {activeTab === "orders" && (

                <div className="orders-page">
                    {ordersLoading ? (
                        <p className="orders-status">Loading orders...</p>
                    ) : orders.length === 0 ? (
                        <div className="orders-empty">
                            <h3>No orders found</h3>
                            <p>Your completed checkout orders will appear here.</p>
                        </div>
                    ) : (
                        orders.map((order) => {
                            const orderItems = getOrderItems(order);

                            return (
                                <button
                                    className="order-card"
                                    key={order._id}
                                    type="button"
                                    onClick={() => setSelectedOrder(order)}
                                >
                                    <div className="order-card-header">
                                        <div>
                                            <h3>Order #{order._id.slice(-8)}</h3>
                                            <p>{new Date(order.createdAt).toLocaleDateString("en-IN")}</p>
                                        </div>
                                        <span className="order-status">
                                            {order.deliveryStatus || order.status || "Pending"}
                                        </span>
                                    </div>

                                    <div className="order-products">
                                        {orderItems.map((item, index) => {
                                            const product = item.product || item.productId || {};
                                            const productTitle = product.title || item.title || "Product";
                                            const productImage = product.image || item.image;
                                            const productPrice = product.salePrice || product.price || item.salePrice || item.price;

                                            return (
                                                <div className="order-product" key={`${order._id}-${index}`}>
                                                    {productImage && (
                                                        <img src={productImage} alt={productTitle} />
                                                    )}
                                                    <div>
                                                        <h4>{productTitle}</h4>
                                                        <p>Quantity: {item.quantity || item.qty || 1}</p>
                                                        <p>Price: Rs {productPrice}</p>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <div className="order-footer">
                                        <p><strong>Total:</strong> Rs {order.totalPrice || order.totalAmount}</p>
                                        <p><strong>Payment:</strong> {order.paymentMethod}</p>
                                        <p><strong>Status:</strong> {order.paymentStatus || "Pending"}</p>
                                    </div>
                                </button>
                            );
                        })
                    )}
                </div>

            )}

            {selectedOrder && (

                <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
                    <div className="modal-content order-detail-modal" onClick={(event) => event.stopPropagation()}>
                        <div className="order-detail-header">
                            <div>
                                <p className="order-detail-label">Order Details</p>
                                <h3>Order #{selectedOrder._id}</h3>
                            </div>
                            <button
                                className="order-detail-close"
                                type="button"
                                onClick={() => setSelectedOrder(null)}
                            >
                                X
                            </button>
                        </div>

                        <div className="order-detail-grid">
                            <div>
                                <span>Name</span>
                                <strong>{selectedOrder.user?.name || profile?.name || "Customer"}</strong>
                            </div>
                            <div>
                                <span>Order ID</span>
                                <strong>{selectedOrder._id}</strong>
                            </div>
                            <div>
                                <span>Amount</span>
                                <strong>Rs {selectedOrder.totalPrice || selectedOrder.totalAmount || 0}</strong>
                            </div>
                            <div>
                                <span>Status</span>
                                <strong>{getOrderStatus(selectedOrder)}</strong>
                            </div>
                            <div>
                                <span>Payment</span>
                                <strong>{selectedOrder.paymentMethod} - {selectedOrder.paymentStatus || "Pending"}</strong>
                            </div>
                            <div>
                                <span>Ordered On</span>
                                <strong>{new Date(selectedOrder.createdAt).toLocaleString("en-IN")}</strong>
                            </div>
                        </div>

                        <div className="order-detail-section">
                            <h4>Delivery Address</h4>
                            <p>{getAddressLine(selectedOrder.shippingAddress)}</p>
                        </div>

                        <div className="order-detail-section">
                            <h4>Order Tracker</h4>
                            <div className="order-tracker">
                                {trackerSteps.map((step, index) => {
                                    const currentIndex = getTrackerIndex(getOrderStatus(selectedOrder));
                                    const isComplete = index <= currentIndex;

                                    return (
                                        <div className={isComplete ? "tracker-step complete" : "tracker-step"} key={step}>
                                            <span></span>
                                            <p>{step}</p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="order-detail-section">
                            <h4>Products</h4>
                            <div className="order-detail-products">
                                {getOrderItems(selectedOrder).map((item, index) => {
                                    const product = item.product || item.productId || {};
                                    const productTitle = product.title || item.title || "Product";
                                    const productImage = product.image || item.image;
                                    const productPrice = product.salePrice || product.price || item.salePrice || item.price;

                                    return (
                                        <div className="order-product" key={`${selectedOrder._id}-detail-${index}`}>
                                            {productImage && <img src={productImage} alt={productTitle} />}
                                            <div>
                                                <h4>{productTitle}</h4>
                                                <p>Quantity: {item.quantity || item.qty || 1}</p>
                                                <p>Price: Rs {productPrice || 0}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {selectedOrder.isReturned && (
                            <div className="order-detail-section return-details">
                                <h4>Return Details</h4>
                                <p><strong>Reason:</strong> {selectedOrder.returnReason || "Other"}</p>
                                <p><strong>Status:</strong> <span className={`return-status-badge ${selectedOrder.returnStatus?.toLowerCase() || "requested"}`}>{selectedOrder.returnStatus || "Requested"}</span></p>
                                {selectedOrder.returnedAt && (
                                    <p><strong>Requested On:</strong> {new Date(selectedOrder.returnedAt).toLocaleString("en-IN")}</p>
                                )}
                            </div>
                        )}

                        <div className="order-detail-actions">
                            {getOrderStatus(selectedOrder) !== "Delivered" && getOrderStatus(selectedOrder) !== "Cancelled" && getOrderStatus(selectedOrder) !== "Returned" && (
                                <button
                                    className="cancel-order-btn"
                                    onClick={() => handleCancelOrder(selectedOrder._id)}
                                    disabled={actionLoading}
                                >
                                    {actionLoading ? "Processing..." : "Cancel Order"}
                                </button>
                            )}
                            {getOrderStatus(selectedOrder) === "Delivered" && !selectedOrder.isReturned && (
                                <button
                                    className="return-order-btn"
                                    onClick={() => handleReturnOrder(selectedOrder._id)}
                                    disabled={actionLoading}
                                >
                                    {actionLoading ? "Processing..." : "Return Order"}
                                </button>
                            )}
                        </div>
                    </div>
                </div>

            )}

            {/* ADDRESS MODAL */}

            {showAddressForm && (

                <div className="modal-overlay">
                    <div className="modal-content">

                        <h3>{editingAddressId ? "Edit Address" : "Address Type"}</h3>

                        {/* Address Type Buttons */}
                        <div className="address-type">
                            <button
                                className={addressForm.type === "Home" ? "active" : ""}
                                onClick={() => handleAddressType("Home")}
                            >
                                Home
                            </button>
                            <button
                                className={addressForm.type === "Office" ? "active" : ""}
                                onClick={() => handleAddressType("Office")}
                            >
                                Office
                            </button>
                            <button
                                className={addressForm.type === "Other" ? "active" : ""}
                                onClick={() => handleAddressType("Other")}
                            >
                                Other
                            </button>
                        </div>

                        <div className="address-grid">

                            <div className="form-group">
                                <label>Full Name</label>
                                <input
                                    name="name"
                                    value={addressForm.name}
                                    placeholder="Enter full name"
                                    onChange={handleAddressChange}
                                />
                            </div>

                            <div className="form-group">
                                <label>Phone Number</label>
                                <input
                                    name="phone"
                                    value={addressForm.phone}
                                    placeholder="Enter 10-digit mobile number"
                                    onChange={handleAddressChange}
                                />
                            </div>

                            <div className="form-group full">
                                <label>Address</label>
                                <textarea
                                    name="address"
                                    value={addressForm.address}
                                    placeholder="Enter house or building details"
                                    onChange={handleAddressChange}
                                ></textarea>
                            </div>

                            <div className="form-group">
                                <label>City/District</label>
                                <input
                                    name="city"
                                    value={addressForm.city}
                                    placeholder="Enter City/District"
                                    onChange={handleAddressChange}
                                />
                            </div>

                            <div className="form-group">
                                <label>State</label>
                                <input
                                    name="state"
                                    value={addressForm.state}
                                    placeholder="Enter state"
                                    onChange={handleAddressChange}
                                />
                            </div>

                            <div className="form-group">
                                <label>Land Mark</label>
                                <input
                                    name="landmark"
                                    value={addressForm.landmark}
                                    placeholder="Enter landmark"
                                    onChange={handleAddressChange}
                                />
                            </div>

                            <div className="form-group">
                                <label>PinCode</label>
                                <input
                                    name="pincode"
                                    value={addressForm.pincode}
                                    placeholder="Enter pincode"
                                    onChange={handleAddressChange}
                                />
                            </div>

                            <div className="form-group">
                                <label>Alternative Phone number (optional)</label>
                                <input
                                    name="altPhone"
                                    value={addressForm.altPhone}
                                    placeholder="Enter alternate phone"
                                    onChange={handleAddressChange}
                                />
                            </div>

                        </div>

                        <div className="modal-buttons">
                            <button
                                className="save-btn"
                                onClick={handleSaveAddress}
                            >
                                {editingAddressId ? "Update" : "Save"}
                            </button>
                            <button
                                className="cancel-btn"
                                onClick={() => {
                                    setShowAddressForm(false);
                                    resetAddressForm();
                                }}
                            >
                                Cancel
                            </button>
                        </div>

                    </div>
                </div>

            )}

        </div>
    );
};

export default Profile;
