import frame33 from "../assets/image/frame33.png";
import "../style/frameBanner.css";

const FrameBanner = () => {
  return (
    <section className="frame-banner-section">
      <img src={frame33} alt="Elegance in Every Bottle" className="frame-banner-image" />
    </section>
  );
};

export default FrameBanner;
