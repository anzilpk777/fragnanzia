import React from "react";
import { FiTruck, FiShield, FiHeadphones } from "react-icons/fi";
import "../style/features.css";
import truck from "../assets/image/truck.png"
import person from "../assets/image/person.png"
import vector from "../assets/image/Vector.png"


const Features = () => {
  return (
    <section className="features-wrapper">
      <div className="features-box">

        {/* Feature 1 */}
        <div className="feature">
          <img src={truck} alt=""  className="imgs"/>
          <div>
            <h4>Fast & Reliable Delivery</h4>
            <p>Get your orders delivered on time, every time.</p>
          </div>
        </div>

        {/* Feature 2 */}
        <div className="feature">
         <img src={vector} alt="" className="imgs"/>
          <div>
            <h4>Secure Payments</h4>
            <p>Shop with confidence using our encrypted payment gateways.</p>
          </div>
        </div>

        {/* Feature 3 */}
        <div className="feature">
          <img src={person} alt="" className="imgs" />
          <div>
            <h4>24/7 Customer Support</h4>
            <p>We’re here to assist you anytime, anywhere.</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Features;
