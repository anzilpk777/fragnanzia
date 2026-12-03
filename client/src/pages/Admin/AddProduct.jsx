import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import "../../style/dashboard.css";
import { createProduct, getCategories } from "../../services/admin-api-services/AdminService";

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
      await createProduct(form);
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
      Swal.fire({
        icon: "success",
        title: "Success",
        text: "Product uploaded successfully",
      });
    } catch (error) {
      console.error(error?.response?.data || error.message);
      Swal.fire({
        icon: "error",
        title: "Upload Failed",
        text: error?.response?.data?.message || "Upload failed",
      });
    }
  };

  useEffect(() => {
    const fetchCategories = async () => {
      const res = await getCategories();
      setCategories(res || []);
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
      <div className="top-bar">
        <div>
          <p className="admin-eyebrow">Catalog</p>
          <h2 className="admin-page-title">Add Product</h2>
        </div>
      </div>

      <form onSubmit={formSubmit} className="classic-form">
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
          {form.image && <p className="muted-cell">Image selected: {imageName}</p>}
        </div>

        <div className="form-actions">
          <button className="submit-btn" type="submit">
            Add Product
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
