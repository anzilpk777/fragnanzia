import React, { useState } from "react";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom";
import "../style/login.css";
import google from "../assets/icons/google.svg";
import facebook from "../assets/icons/facebook.svg";
import caucasian from "../assets/image/caucasian.png";
import { FiEyeOff, FiLock, FiMail, FiUser } from "react-icons/fi";
import { setAuthSession } from "../utils/authSession";
import useAuth from "../hooks/useAuth";
import { postRegister } from "../services/user-api-service/UserService";

const Signup = () => {
  const navigate = useNavigate();
  const { setAuth } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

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
      Swal.fire({
        icon: "error",
        title: "Password Mismatch",
        text: "Passwords do not match",
      });
      return;
    }
    if (!form.agree) {
      Swal.fire({
        icon: "warning",
        title: "Terms Required",
        text: "Please agree to the terms and conditions.",
      });
      return;
    }

    try {
      const response = await postRegister({
        name: form.name,
        email: form.email,
        password: form.password,
      });

      setAuthSession({
        token: response?.token,
        user: response?.user,
      });
      setAuth({
        accessToken: response?.token,
        id: response?.user?._id || response?.user?.id,
        image: response?.user?.profileImage || response?.user?.image || "",
        name: response?.user?.name || "",
        role: response?.user?.role || "",
      });

      Swal.fire({
        icon: "success",
        title: "Registration Successful",
        text: response?.message || "Registration successful",
      });
      navigate("/home");
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message || error?.message || "Registration failed";
      Swal.fire({
        icon: "error",
        title: "Registration Failed",
        text: errorMessage,
      });
    }
  };

  return (
    <div className="sign_up_page signup-page">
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
          <span></span>
          Or sign up with email
          <span></span>
        </p>

        <div className="sign_up_page-create_account_details">
          <form onSubmit={handleSubmit}>
            <div className="sign_up_page-user_details">
              <div className="sign_up_page-user_input_groups">
                <div className="sign_up_page-user_name_field signup-input-wrap">
                  <FiUser />
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your username"
                  />
                </div>

                <div className="sign_up_page-user_email_field signup-input-wrap">
                  <FiMail />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your E - Mail"
                  />
                </div>

                <div className="sign_up_page-user_password_field signup-input-wrap">
                  <FiLock />
                  <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                  />
                  <FiEyeOff className="signup-password-eye" />
                </div>

                <div className="sign_up_page-user_confirm_password_field signup-input-wrap">
                  <FiLock />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                  />
                  <FiEyeOff className="signup-password-eye" />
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
