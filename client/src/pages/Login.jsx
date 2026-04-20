import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../style/login.css";
import google from "../assets/icons/google.svg";
import facebook from "../assets/icons/facebook.svg";
import caucasian from "../assets/image/caucasian.png";
import axios from "axios";
import { isAuthSessionValid, setAuthSession } from "../utils/authSession";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  useEffect(() => {
    if (isAuthSessionValid()) {
      navigate("/home");
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/api/login", form);
      const token = response?.data?.token;
      const user = response?.data?.user;
      setAuthSession({ token, user });
      alert("Login successful");
      navigate("/home");
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message || error?.message || "Login failed";
      alert(errorMessage);
    }
  };

  return (
    <div className="sign_up_page">
      <div className="sign_up_page-image_section">
        <img src={caucasian} alt="" className="sign_up_page-img" />
        <div className="sign_up_page-image_text">
          <h1 className="sign_up_page-image_title">Welcome Back!</h1>
          <p className="sign_up_page-image_description">
            Sign in to access your account and continue shopping with Fragranza.
          </p>
        </div>
      </div>

      <div className="sign_up_page-create_account_section">
        <div className="sign_up_page-create_account">
          <button className="sign_up_page-create_account_google_btn">
            <img src={google} alt="" /> Google
          </button>
          <button className="sign_up_page-create_account_facebook_btn">
            <img src={facebook} alt="" /> Facebook
          </button>
        </div>

        <p className="sign_up_page-create_account_with_email_text">
          Or sign in with email
        </p>

        <div className="sign_up_page-create_account_details">
          <form onSubmit={handleSubmit}>
            <div className="sign_up_page-user_details">
              <div className="sign_up_page-user_input_groups">
                <div className="sign_up_page-user_email_field">
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your E - Mail"
                  />
                </div>
                <div className="sign_up_page-user_password_field">
                  <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                  />
                </div>
              </div>
            </div>
            <button type="submit" className="sign_up_page-btn">
              Log In
            </button>
            <p className="sign_up_page-alredy_account_text">
              Don&apos;t have an account? <Link to="/signup">Sign Up</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
