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
    image:null
  });
  const inputFile = (e) => {
    setFormData(previous => ({ ...previous, image: e.target.files[0] }))
  }



  const formSubmit = async (event) => {

    event.preventDefault()
    try {
      const data = new FormData()

      data.append("name", formData.name)
      data.append("qty", formData.qty)
      data.append("price", formData.price)
      data.append("salePrice", formData.salePrice)
      data.append("category", formData.category)
      data.append("description", formData.description)
      data.append("image", formData.image)

      await axios.post(PRODUCT_API, data)

      setFormData({
        name: '',
        qty: '',
        price: '',
        salePrice: '',
        category: '',
        description: '',
        image: null
      })
      alert("Product uploaded successfully");


    } catch (error) {
      console.error(error.response.data.message);
      alert("Upload failed");
    }


  }

  useEffect(() => {
    const fetchCategories = async () => {
      const res = await axios.get(CATEGORY_API);
      setCategories(res.data);
    };
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value, type } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    });
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   await axios.post(PRODUCT_API, form);

  // };

  return (
    <div className="add-product-container">


      <form onSubmit={formSubmit}>


        <div className="form-grid">

          <div className="form-group">
            <label>Product Title/Name</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Product Price</label>
            <input
              name="price"
              value={form.price}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Sale Price</label>
            <input
              name="salePrice"
              value={form.salePrice}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Product Quantity</label>
            <input
              type="number"
              name="quantity"
              value={form.quantity}
              onChange={handleChange}
            />
          </div>


          <div className="form-group">
            <label>Category</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option value="">Select Category</option>

              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.title}
                </option>
              ))}

            </select>
          </div>

          {/* OFFER */}
          <div className="form-group">
            <label>Offer</label>
            <select
              name="offer"
              value={form.offer}
              onChange={handleChange}
            >
              {/* <option>Select Offers</option>
              <option>10% OFF</option>
              <option>20% OFF</option>
              <option>Buy 1 Get 1</option> */}
            </select>
          </div>

        </div>
        <div className="form-group full">
          <label>Product Description</label>
          <textarea
            rows="6"
            name="description"
            value={form.description}
            onChange={handleChange}
          />
        </div>

        IMAGE UPLOAD
        <div className="upload-box">
          <input type="file" accept='image' onChange={inputFile} />
        </div>

        <button className="submit-btn" type="submit">
          Add Product
        </button>

      </form>

    </div>
  );
};

export default AddProduct;