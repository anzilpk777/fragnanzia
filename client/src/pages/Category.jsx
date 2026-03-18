import "../style/category.css";
import aurum from '../assets/image/aurum.png'

const categories = [
  { name: "Eau De Parfum", img: "/image/aurum.png" },
  { name: "Concentrated", img: "/images/cat2.png" },
  { name: "Deodorants", img: "/images/cat3.png" },
  { name: "Body Mist", img: "/images/cat4.png" },
  { name: "Combo", img: "/images/cat5.png" },

   { name: "Eau De Parfum", img: "/image/aurum.png" },
  { name: "Concentrated", img: "/images/cat2.png" },
  { name: "Deodorants", img: "/images/cat3.png" },
  { name: "Body Mist", img: "/images/cat4.png" },
  { name: "Combo", img: "/images/cat5.png" },

];

const Category = () => {
  return (
    <section className="categories">
      <div className="section-header">
        <h2>Explore <span>Categories</span></h2>
        <p className="see-all">See All</p>
      </div>

      <div className="category-row">
        {categories.map((cat, i) => (
          <div className="category-card" key={i}>
            <div className="circle">
              <img src={aurum} alt={cat.name} />
            </div>
            <p>{cat.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Category;
