import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import { FiHeart } from "react-icons/fi";
import { useSearch } from "../Context/SearchContext";
import { useWishlist } from "../Context/WishlistContext";
import { isAuthSessionValid } from "../utils/authSession";
import cart from "../assets/icons/cart.svg";
import bell from "../assets/icons/bell.svg";
import user from "../assets/icons/user.svg";
import "../style/Navbar.css";
import { FiMenu, FiX } from "react-icons/fi";


const Navbar = () => {
  const navigate = useNavigate();
  const { searchTerm, setSearchTerm } = useSearch();
  const { wishlistCount } = useWishlist();
  const [menuOpen, setMenuOpen] = useState(false);

  const [products, setProducts] = useState([]);
  const searchRef = useRef();

  useEffect(() => {
    const checkSession = () => {
      if (!isAuthSessionValid()) {
        navigate("/login");
      }
    };

    checkSession();
    const sessionTimer = setInterval(checkSession, 60000);

    return () => clearInterval(sessionTimer);
  }, [navigate]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => setProducts(data));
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


          <div className="icon-circle">
            <img src={bell} alt="" onClick={() => navigate("/profile")}/>
          </div>

          <div className="icon-circle nav-heart" onClick={() => navigate("/wishlist")}>
            <FiHeart />
            {wishlistCount > 0 && <span className="nav-badge">{wishlistCount}</span>}
          </div>

          <div className="icon-circle" onClick={() => navigate("/cart")}>
            <img src={cart} alt="" />
          </div>

          <div className="icon-circle"  >
            <img src={user} alt="" />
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
