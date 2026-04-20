import React, { useState, useEffect } from "react";
import "../style/profile.css";
import { FaEyeSlash } from "react-icons/fa";
import axios from "axios";
import { useSearchParams } from "react-router-dom";
import { getAuthUserId } from "../utils/authSession";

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
    const [addressForm, setAddressForm] = useState(emptyAddressForm);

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

            const res = await axios.get(`http://localhost:5000/api/profile/${user}`);

            if (res.data) {
                setProfile(res.data);
            }

        } catch (error) {

            console.log(error);

        }

    };

    const fetchAddress = async () => {

        try {

            const res = await axios.get(`http://localhost:5000/api/address/${user}`);

            setAddresses(res.data);

        } catch (error) {

            console.log("Error loading address");

        }

    };

    const fetchOrders = async () => {

        setOrdersLoading(true);

        try {

            const res = await axios.get(`http://localhost:5000/api/orders/${user}`);

            setOrders(Array.isArray(res.data) ? res.data : []);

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

            const res = await axios.put(`http://localhost:5000/api/profile/${user}`, profile);

            if (res.data?.data) {
                setProfile(res.data.data);
            }

            setIsEditing(false);

        } catch (error) {

            alert(error?.response?.data?.message || "Profile update failed");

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
                await axios.put(`http://localhost:5000/api/address/${editingAddressId}`, payload);
            } else {
                await axios.post("http://localhost:5000/api/address", payload);
            }

            setShowAddressForm(false);
            resetAddressForm();
            fetchAddress();

        } catch (error) {

            alert(error?.response?.data?.message || "Address save failed");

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

            await axios.delete(`http://localhost:5000/api/address/${addressId}`);
            fetchAddress();

        } catch (error) {

            alert(error?.response?.data?.message || "Address delete failed");

        }

    };

    const handleSetDefaultAddress = async (addressId) => {

        try {

            await axios.put(`http://localhost:5000/api/address/${addressId}/default`);
            fetchAddress();

        } catch (error) {

            alert(error?.response?.data?.message || "Default address update failed");

        }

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
                            const orderItems = Array.isArray(order.orderItems)
                                ? order.orderItems
                                : order.orderItems
                                    ? [order.orderItems]
                                    : order.items || [];

                            return (
                                <div className="order-card" key={order._id}>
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
                                </div>
                            );
                        })
                    )}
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
