import React, { useEffect, useRef, useState } from "react";
import "../style/Slider.css";
import first from "../assets/image/first.png"
import third from "../assets/image/third.png"
import caucasian from "../assets/image/caucasian.png";


const ProductSlider = () => {


  return (
    <div className="collection-row">
  <div className="collection-card active">
    <img src={first} />
    <span className="overlay-text">New Arrivals</span>
  </div>

  <div className="collection-card">
    <img src={caucasian} />
    <span className="overlay-text">Limited Edition</span>
  </div>

  <div className="collection-card">
    <img src={third} />
    <span className="overlay-text">Best Sellers</span>
  </div>
</div>




  );
};

export default ProductSlider;
