import React, { useState, useEffect } from "react";
import axios from "axios";
import "../../style/dashboard.css";

const PRODUCT_API = "http://localhost:5000/api/products";
const CATEGORY_API = "http://localhost:5000/api/category";

const AddProduct = () => {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    title: "",
    price: "",
    salePrice: "",
    quantity: "",
    category: "",
    offer: "",
    description: "",
    image: null,
  });
  const [imageName, setImageName] = useState("");

  const convertFileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const inputFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const base64Image = await convertFileToBase64(file);
    setForm((previous) => ({ ...previous, image: base64Image }));
    setImageName(file.name);
  };

  const formSubmit = async (event) => {
    event.preventDefault();
    try {
      await axios.post(PRODUCT_API, form);
      setForm({
        title: "",
        price: "",
        salePrice: "",
        quantity: "",
        category: "",
        offer: "",
        description: "",
        image: null,
      });
      setImageName("");
      alert("Product uploaded successfully");
    } catch (error) {
      console.error(error?.response?.data || error.message);
      alert(error?.response?.data?.message || "Upload failed");
    }
  };

  useEffect(() => {
    const fetchCategories = async () => {
      const res = await axios.get(CATEGORY_API);
      setCategories(res.data);
    };
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });
  };

  return (
    <div className="add-product-container">
      <form onSubmit={formSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Product Title/Name</label>
            <input name="title" value={form.title} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Product Price</label>
            <input name="price" value={form.price} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Sale Price</label>
            <input name="salePrice" value={form.salePrice} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Product Quantity</label>
            <input type="number" name="quantity" value={form.quantity} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Category</label>
            <select name="category" value={form.category} onChange={handleChange}>
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.title}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Offer</label>
            <select name="offer" value={form.offer} onChange={handleChange}>
              <option value="">No offer</option>
              <option value="10% OFF">10% OFF</option>
              <option value="20% OFF">20% OFF</option>
              <option value="Buy 1 Get 1">Buy 1 Get 1</option>
            </select>
          </div>
        </div>

        <div className="form-group full">
          <label>Product Description</label>
          <textarea rows="6" name="description" value={form.description} onChange={handleChange} />
        </div>

        <div className="form-group full">
          <label>Image Upload</label>
          <div className="upload-box">
            <input type="file" accept="image/*" onChange={inputFile} />
          </div>
          {form.image && <p>Image selected: {imageName}</p>}
        </div>

        <button className="submit-btn" type="submit">
          Add Product
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
