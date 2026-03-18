import caucasian from "../assets/image/caucasian.png";
import perfume from "../assets/image/perfume.png";


import React from "react";
import "../style/About.css";

const About = () => {
  return (
    <div className="about-container">
      {/* TITLE */}
      <div className="about-title">
        <h1>About Fragraniza</h1>
        <span>Home &gt; About</span>
      </div>

      {/* CONTENT */}
      <div className="about-section">
        {/* LEFT TEXT */}
        <div className="about-left">
          <p>
            At Fragraniza, we believe that a perfume is more than just a scent—it
            is a story, an art, and a science combined to create memories that
            linger. Our journey began with a vision to craft exquisite fragrances
            that capture the essence of individuality and elevate every moment
            into something timeless.
          </p>

          <p>
            Guided by passion and precision, we source the finest ingredients
            from around the world to create perfumes that resonate with
            authenticity and luxury. Each bottle is a masterpiece, meticulously
            crafted to deliver an unparalleled sensory experience.
          </p>

          <p>
            Our commitment goes beyond creating fragrances. We aim to inspire
            confidence, evoke emotions, and celebrate uniqueness through every
            drop we produce. Fragraniza isn’t just a brand—it’s a celebration of
            you, your style, and your moments.
          </p>

          <p>
            With a legacy built on quality, artistry, and innovation, we invite
            you to explore our collection and find a scent that speaks your
            story.
          </p>
        </div>

        {/* RIGHT IMAGES */}
        <div className="about-right">
          <img src={perfume} alt="Perfume spray" />
          <img src={caucasian} alt="Perfume bottle" />
        </div>
      </div>
    </div>
  );
};

export default About;
