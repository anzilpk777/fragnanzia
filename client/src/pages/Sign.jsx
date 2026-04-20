import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../style/login.css";
import google from "../assets/icons/google.svg";
import facebook from "../assets/icons/facebook.svg";
import caucasian from "../assets/image/caucasian.png";
import axios from "axios";
import { isAuthSessionValid, setAuthSession } from "../utils/authSession";

const Signup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  useEffect(() => {
    if (isAuthSessionValid()) {
      navigate("/home");
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    if (!form.agree) {
      alert("Please agree to the terms and conditions.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/api/register", {
        name: form.name,
        email: form.email,
        password: form.password,
      });
      setAuthSession({
        token: response?.data?.token,
        user: response?.data?.user,
      });
      alert(response?.data?.message || "Registration successful");
      navigate("/home");
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message || error?.message || "Registration failed";
      alert(errorMessage);
    }
  };

  return (
    <div className="sign_up_page">
      <div className="sign_up_page-image_section">
        <img src={caucasian} alt="" className="sign_up_page-img" />
        <div className="sign_up_page-image_text">
          <h1 className="sign_up_page-image_title">Let's Get Started!</h1>
          <p className="sign_up_page-image_description">
            Create your account and unlock the <br />
            full potential of Fragranzia.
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
          Or sign up with email
        </p>

        <div className="sign_up_page-create_account_details">
          <form onSubmit={handleSubmit}>
            <div className="sign_up_page-user_details">
              <div className="sign_up_page-user_input_groups">
                <div className="sign_up_page-user_name_field">
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your username"
                  />
                </div>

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

                <div className="sign_up_page-user_confirm_password_field">
                  <input
                    type="password"
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                  />
                </div>
              </div>

              <div className="sign_up_page-condition_box">
                <input
                  type="checkbox"
                  name="agree"
                  checked={form.agree}
                  onChange={handleChange}
                />
                <p className="sign_up_page-condition_box_text">
                  Agree with <span>Terms & Conditions</span>
                </p>
              </div>
            </div>
            <button type="submit" className="sign_up_page-btn">
              Sign up
            </button>
            <p className="sign_up_page-alredy_account_text">
              Already have an account? <Link to="/login">Log In</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
