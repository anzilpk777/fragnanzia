import React from "react";
import per1 from "../assets/image/perfume1.png";
import per2 from "../assets/image/perfume2.png";
import p1 from "../assets/image/p1.png"
import p2 from "../assets/image/p2.png"
import p3 from "../assets/image/p3.png"
import "../style/hero.css";


const Hero = () => {
  return (
    <>
      <section className="hero">
        <div className="hero-left">
          <h1>
            Discover perfumes that <br />
            celebrate individuality
          </h1>

          <p>
            Every moment with an unforgettable <br />
            essence.
          </p>

          <button className="shop-btn" onClick={() => navigate("/Pshow")}>Shop Now</button>
        </div>

        <div className="hero-right">
          <img src={per1} className="img-main" alt="perfume" />
          <img src={per2} className="img-secondary" alt="perfume" />
        </div>

        <div className="dots">
          <span className="dot active"></span>
          <span className="dot"></span>
        </div>
      </section>
      <section className="cards">
        <div className="card">
          <h3>Unlock Exclusive<br></br> Offers</h3>
          <p>Discover special deals<br></br> tailored just for you!</p>
          <img src={p1} alt="" className="p1" />
        </div>

        <div className="card center">
          <h3>Gift a Scents to your loved one.</h3>
          <p>Make your love more beautiful</p>
          <img src={p2} alt="" className="p1" />

        </div>

        <div className="card">
          <h3>Luxury Scents</h3>
          <p>Starting at ₹4,000</p>
          <button className="badge">SHOP NOW</button>
          <img src={p3} alt="" className="p1" />
        </div>
      </section>
    </>
  );
};

export default Hero;
