import React, { useEffect, useState } from "react";
import "../../style/dashboard.css";
import axios from "axios";
import { Link } from "react-router-dom";

const API = "http://localhost:5000/api/products";

const AdminProduct = () => {

  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(API);
      setProducts(res.data);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };
  console.log(products);
  

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="products-page">

      {/* TOP BAR */}
      <div className="top-bar">

        <div className="btn-group">
          <button className="light-btn">Export</button>
          <button className="light-btn">Import</button>
        </div>

        <Link to="/add-product">
          <button className="add-btn">+ Add Product</button>
        </Link>

      </div>


      {/* TABLE CARD */}
      <div className="table-card">

        <table className="product-table">

          <thead>
            <tr>
              <th>Product Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Sale Price</th>
              <th>Stock</th>
              <th>Actions</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {products.length === 0 ? (
              <tr>
                <td colSpan="7" className="empty">
                  No products available
                </td>
              </tr>
            ) : (

              products.map((p) => (
                <tr key={p._id}>

                  <td className="product-name">{p.title}</td>

                  <td>{p.category.title}</td>

                  <td>₹{p.price}</td>

                  <td>₹{p.salePrice}</td>

                  <td>{p.quantity}</td>

                  <td className="actions">
                    <button className="edit-btn">edit</button>
                    <button className="delete-btn">delete</button>
                  </td>

                  <td>
                    <span className="status active">Active</span>
                  </td>

                </tr>
              ))

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default AdminProduct;