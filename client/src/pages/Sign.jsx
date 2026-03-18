import React, { useState } from "react";
import "../style/login.css";
import google from "../assets/icons/google.svg";
import facebook from "../assets/icons/facebook.svg";
import caucasian from "../assets/image/caucasian.png";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const validate = () => {

    let newErrors = {};

    if (!form.username) newErrors.username = "Username is required";

    if (!form.email) newErrors.email = "Email is required";

    if (!form.password) newErrors.password = "Password is required";

    if (!form.confirmPassword)
      newErrors.confirmPassword = "Confirm your password";

    if (
      form.password &&
      form.confirmPassword &&
      form.password !== form.confirmPassword
    )
      newErrors.confirmPassword = "Passwords do not match";

    if (!form.agree) newErrors.agree = "You must agree to terms";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!validate()) return;

    try {

      await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          name: form.username,
          email: form.email,
          password: form.password
        }
      );

      alert("Signup Successful 🎉");

      navigate("/signin");

    } catch (error) {

      alert(
        error.response?.data?.message || "Registration failed"
      );

    }

  };

  return (
    <div className="auth-root">

      <div className="signup-container">

        {/* LEFT IMAGE */}
        <div className="signup-left">
          <img src={caucasian} alt="perfume" />

          <div className="overlay">
            <h1>Let’s Get Started!</h1>
            <p>
              Create your account and unlock the<br />
              full potential of Fragranza.
            </p>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="signup-right">

          <div className="social-buttons">
            <button><img src={google} alt="" /></button>
            <button><img src={facebook} alt="" /></button>
          </div>

          <div className="divider">Or sign up with email</div>

          <form onSubmit={handleSubmit}>

            <input
              name="username"
              placeholder="Enter your username"
              onChange={handleChange}
            />
            {errors.username && <span className="error">{errors.username}</span>}

            <input
              name="email"
              placeholder="Enter your E-Mail"
              onChange={handleChange}
            />
            {errors.email && <span className="error">{errors.email}</span>}

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              onChange={handleChange}
            />
            {errors.password && <span className="error">{errors.password}</span>}

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              onChange={handleChange}
            />
            {errors.confirmPassword &&
              <span className="error">{errors.confirmPassword}</span>
            }

            <label className="terms">
              <input
                type="checkbox"
                name="agree"
                onChange={handleChange}
              />
              Agree with <span>Terms & Conditions</span>
            </label>

            {errors.agree && <span className="error">{errors.agree}</span>}

            <button className="signup-btn">
              Sign Up
            </button>

          </form>

          <p className="signin-text">
            Already have an account?{" "}
            <span onClick={() => navigate("/signin")}>
              Sign in
            </span>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Login;