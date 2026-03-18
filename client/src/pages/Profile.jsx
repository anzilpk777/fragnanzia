import React, { useState, useEffect } from "react";
import "../style/profile.css";
import { FaEyeSlash } from "react-icons/fa";
import axios from "axios";

const Profile = () => {

    const user = "69ae62a115595f0cff4981de";

    const [activeTab, setActiveTab] = useState("profile");
    const [isEditing, setIsEditing] = useState(false);
    const [showAddressForm, setShowAddressForm] = useState(false);

    const [profile, setProfile] = useState({
        name: "",
        email: "",
        phone: "",
        dob: "",
        gender: "",
        password: ""
    });

    const [addresses, setAddresses] = useState([]);

    const [addressForm, setAddressForm] = useState({
        type: "Home",
        name: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        landmark: "",
        pincode: "",
        altPhone: ""
    });

    /* Fetch profile + address */

    useEffect(() => {

        fetchProfile();
        fetchAddress();

    }, []);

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

            

            setIsEditing(false);

            fetchProfile();

        } catch (error) {

            console.log("Profile update failed");

        }

    };

    /* Address input change */

    const handleAddressChange = (e) => {

        setAddressForm({
            ...addressForm,
            [e.target.name]: e.target.value
        });

    };

    /* Save address */

    const handleSaveAddress = async () => {

        try {

            await axios.post("http://localhost:5000/api/address", {
                userId: user,
                ...addressForm
            });

          

            setShowAddressForm(false);

            fetchAddress();

        } catch (error) {

            console.log("Address save failed");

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
                    onClick={() => setActiveTab("profile")}
                >
                    Profile
                </button>

                <button
                    className={activeTab === "address" ? "tab active" : "tab"}
                    onClick={() => setActiveTab("address")}
                >
                    Address
                </button>

                <button
                    className={activeTab === "orders" ? "tab active" : "tab"}
                    onClick={() => setActiveTab("orders")}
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
                            onClick={() => setShowAddressForm(true)}
                        >
                            Add Address
                        </button>
                    </div>

                    {addresses.map((addr) => (

                        <div className="address-card" key={addr._id}>

                            <div className="address-card-top">
                                <h4>Address</h4>
                                <span className="address-tag">{addr.type}</span>
                            </div>

                            <p className="name">{addr.name}</p>

                            <p className="address-text">
                                {addr.address}, {addr.city}, {addr.state} - {addr.pincode}
                            </p>

                            <p className="phone">{addr.phone}</p>

                        </div>

                    ))}

                </div>

            )}

            {/* ADDRESS MODAL */}

            {showAddressForm && (

                <div className="modal-overlay">
  <div className="modal-content">

    <h3>Address Type</h3>

    {/* Address Type Buttons */}
    <div className="address-type">
      <button className="active">🏠 Home</button>
      <button>🏢 Office</button>
      <button>📍 Other</button>
    </div>

    <div className="address-grid">

      <div className="form-group">
        <label>Full Name</label>
        <input
          name="name"
          placeholder="Enter full name"
          onChange={handleAddressChange}
        />
      </div>

      <div className="form-group">
        <label>Phone Number</label>
        <input
          name="phone"
          placeholder="Enter 10-digit mobile number"
          onChange={handleAddressChange}
        />
      </div>

      <div className="form-group full">
        <label>Address</label>
        <textarea
          name="address"
          placeholder="Enter house or building details"
          onChange={handleAddressChange}
        ></textarea>
      </div>

      <div className="form-group">
        <label>City/District</label>
        <input
          name="city"
          placeholder="Enter City/District"
          onChange={handleAddressChange}
        />
      </div>

      <div className="form-group">
        <label>State</label>
        <input
          name="state"
          placeholder="Enter state"
          onChange={handleAddressChange}
        />
      </div>

      <div className="form-group">
        <label>Land Mark</label>
        <input
          name="landmark"
          placeholder="Enter landmark"
          onChange={handleAddressChange}
        />
      </div>

      <div className="form-group">
        <label>PinCode</label>
        <input
          name="pincode"
          placeholder="Enter pincode"
          onChange={handleAddressChange}
        />
      </div>

      <div className="form-group">
        <label>Alternative Phone number (optional)</label>
        <input
          name="altPhone"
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
        Save
      </button>
    </div>

  </div>
</div>

            )}

        </div>
    );
};

export default Profile;