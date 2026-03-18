import React from "react";
import "../style/footer.css";
import {
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaYoutube,
  FaLinkedin,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        {/* Logo */}
        <div className="footer-logo">
          <h2>Fragranzia</h2>
        </div>

        {/* Pages */}
        <div className="footer-col">
          <h4>Pages</h4>
          <ul>
            <li>Home</li>
            <li>Products</li>
            <li>Gifting</li>
            <li>About</li>
            <li>Profile</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li>Privacy policy</li>
            <li>Terms and conditions</li>
            <li>FAQs</li>
            <li>Customer service</li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div className="footer-col">
          <div className="contact">
            <p><FaEnvelope /> frtrafurniture@gmail.com</p>
            <p><FaPhoneAlt /> +91 9876543210</p>
          </div>

          <h4>Social Media</h4>
          <div className="social-icons">
            <FaInstagram />
            <FaFacebook />
            <FaTwitter />
            <FaYoutube />
            <FaLinkedin />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>
          Web Accessibility | Terms of Use | Privacy Statement | Contact Us
        </p>
        <p>© 2024 fragranzia Company. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
