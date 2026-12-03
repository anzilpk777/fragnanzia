import React, { useState } from "react";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom";
import "../style/login.css";
import google from "../assets/icons/google.svg";
import facebook from "../assets/icons/facebook.svg";
import caucasian from "../assets/image/caucasian.png";
import { FiEyeOff, FiLock, FiUser } from "react-icons/fi";
import { setAuthSession } from "../utils/authSession";
import useAuth from "../hooks/useAuth";
import { postLogin } from "../services/user-api-service/UserService";

const Login = () => {
  const { setAuth } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await postLogin(form);
      const token = response?.token;
      const user = response?.user;

      setAuthSession({ token, user });
      setAuth({
        accessToken: token,
        id: user?._id || user?.id,
        image: user?.profileImage || user?.image || "",
        name: user?.name || "",
        role: user?.role || "",
      });

      Swal.fire({
        icon: "success",
        title: "Login Successful",
        text: response?.message || "Login successful",
      });
      navigate("/home");
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message || error?.message || "Login failed";
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: errorMessage,
      });
    }
  };

  return (
    <div className="sign_up_page login-page">
      <div className="sign_up_page-image_section">
        <img src={caucasian} alt="" className="sign_up_page-img" />
        <div className="sign_up_page-image_text">
          <h1 className="sign_up_page-image_title">Welcome Back!</h1>
          <p className="sign_up_page-image_description">
            Glad to see you again! Access your account to explore more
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
          Or sign In with email
          <span></span>
        </p>

        <div className="sign_up_page-create_account_details">
          <form onSubmit={handleSubmit}>
            <div className="sign_up_page-user_details">
              <div className="sign_up_page-user_input_groups">
                <div className="sign_up_page-user_email_field login-input-wrap">
                  <FiUser />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your username"
                  />
                </div>
                <div className="sign_up_page-user_password_field login-input-wrap">
                  <FiLock />
                  <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                  />
                  <FiEyeOff className="login-password-eye" />
                </div>
              </div>
            </div>
            <button className="forgot-password-link" type="button">
              Forgot Password?
            </button>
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
