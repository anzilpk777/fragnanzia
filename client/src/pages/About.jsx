import React from "react";
import caucasian from "../assets/image/caucasian.png";
import perfume from "../assets/image/perfume.png";
import "../style/About.css";

const About = () => {
  return (
    <main className="about-container">
      <div className="about-title">
        <h1>About Fragraniza</h1>
        <span>Home &gt; About</span>
      </div>

      <section className="about-section">
        <div className="about-left">
          <p>
            At Fragraniza, we believe that a perfume is more than just a scent-it's
            a story, an art, and a science combined to create memories that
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
            drop we produce. Fragraniza isn't just a brand-it's a celebration of
            you, your style, and your moments.
          </p>

          <p>
            With a legacy built on quality, artistry, and innovation, we invite
            you to explore our collection and find a scent that speaks your
            story.
          </p>
        </div>

        <div className="about-right">
          <div className="about-image about-image-top">
            <img src={perfume} alt="Perfume spray" />
          </div>
          <div className="about-image about-image-bottom">
            <img src={caucasian} alt="Perfume bottle" />
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
