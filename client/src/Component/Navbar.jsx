import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import { FiHeart } from "react-icons/fi";
import { useSearch } from "../Context/SearchContext";
import { useWishlist } from "../Context/WishlistContext";
import { useCart } from "../Context/CartContext";
import useAuth from "../hooks/useAuth";
import { clearAuthSession } from "../utils/authSession";
import cart from "../assets/icons/cart.svg";
import bell from "../assets/icons/bell.svg";
import user from "../assets/icons/user.svg";
import "../style/Navbar.css";
import { FiMenu, FiX } from "react-icons/fi";
import { getProducts } from "../services/admin-api-services/AdminService";


const Navbar = () => {
  const navigate = useNavigate();
  const { searchTerm, setSearchTerm } = useSearch();
  const { wishlistCount } = useWishlist();
  const { cartCount } = useCart();
  const { auth, setAuth } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const [products, setProducts] = useState([]);
  const searchRef = useRef();
  const accountRef = useRef();

  const handleLogout = () => {
    clearAuthSession();
    setAuth({});
    setAccountOpen(false);
    navigate("/login");
  };

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data || []);
      } catch (error) {
        console.error("Failed to load products", error);
      }
    };

    loadProducts();
  }, []);

  // 🔍 FILTERED SEARCH RESULTS
  const filteredProducts = products
    .filter(p =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .slice(0, 5); // limit results

  // ❌ Close popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchTerm("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleAccountClickOutside = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
    };

    document.addEventListener("mousedown", handleAccountClickOutside);
    return () => document.removeEventListener("mousedown", handleAccountClickOutside);
  }, []);

  return (
    <>
      <header className="navbar">
        <h2 className="logo">Fragranzia</h2>

        {/* DESKTOP MENU */}
        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li onClick={() => navigate("/home")}>Home</li>

          <li onClick={() => navigate("/Pshow")}>Products</li>

          <li>Gifting</li>
          <li onClick={() => navigate("/about")}>About</li>

        </ul>

        <div className="nav-right">
          {/* SEARCH (hidden on mobile via CSS) */}
          <div className="search-box" ref={searchRef}>
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search Here"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            {searchTerm && filteredProducts.length > 0 && (
              <div className="search-popup">
                {filteredProducts.map(product => (
                  <div
                    key={product._id}
                    className="search-item"
                    onClick={() => {
                      navigate(`/product/${product._id}`);
                      setSearchTerm("");
                    }}
                  >
                    <img src={product.image} alt="" />
                    <span>{product.title}</span>
                  </div>
                ))}
              </div>
            )}
          </div>


          {auth?.accessToken && (
            <div className="icon-circle">
              <img src={bell} alt="" onClick={() => navigate(auth?.role === "admin" ? "/admin/dashboard" : "/profile")}/>
            </div>
          )}

          <div className="icon-circle nav-heart" onClick={() => navigate("/wishlist")}>
            <FiHeart />
            {wishlistCount > 0 && <span className="nav-badge">{wishlistCount}</span>}
          </div>

          <div className="icon-circle" onClick={() => navigate("/cart")}>
            <img src={cart} alt="" />
            {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
          </div>

          <div className="account-menu-wrap" ref={accountRef}>
            {auth?.accessToken ? (
              <>
                <button
                  className="icon-circle account-trigger"
                  type="button"
                  onClick={() => setAccountOpen((open) => !open)}
                  aria-label="Open account menu"
                >
                  <img src={user} alt="" />
                </button>

                {accountOpen && (
                  <div className="account-menu">
                    <button type="button" onClick={() => navigate(auth?.role === "admin" ? "/admin/dashboard" : "/profile")}>
                      {auth?.role === "admin" ? "Dashboard" : "Profile"}
                    </button>
                    <button type="button" onClick={handleLogout}>
                      Logout
                    </button>
                  </div>
                )}
              </>
            ) : (
              <button
                className="signin-btn"
                type="button"
                onClick={() => navigate("/login")}
              >
                Sign In
              </button>
            )}
          </div>

          {/* HAMBURGER */}
          <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FiX /> : <FiMenu />}
          </div>
        </div>
      </header>


      <div className="offer-strip">
        ENJOY FESTIVE DISCOUNTS! FREE SHIPPING ABOVE 999 !
      </div>
    </>
  );
};

export default Navbar;
