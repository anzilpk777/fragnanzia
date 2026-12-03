import React, { useEffect, useState } from "react";
import "../../style/dashboard.css";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import {
  getProducts,
  getCategories,
  updateProduct,
  deleteProduct,
} from "../../services/admin-api-services/AdminService";

const AdminProduct = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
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

  const fetchProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res || []);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(res || []);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const handleEditClick = (product) => {
    setEditingId(product._id);
    setEditForm({
      title: product.title,
      price: product.price,
      salePrice: product.salePrice || "",
      quantity: product.quantity,
      category: product.category?._id || "",
      offer: product.offer || "",
      description: product.description || "",
      image: product.image,
    });
    setImageName(product.image ? "Current image" : "");
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const inputEditFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const base64Image = await convertFileToBase64(file);
    setEditForm((prev) => ({ ...prev, image: base64Image }));
    setImageName(file.name);
  };

  const handleSaveEdit = async () => {
    try {
      await updateProduct(editingId, editForm);
      setEditingId(null);
      setEditForm({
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
      fetchProducts();
      Swal.fire({
        icon: "success",
        title: "Success",
        text: "Product updated successfully",
      });
    } catch (error) {
      console.log(error.response?.data || error.message);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to update product",
      });
    }
  };

  const handleDeleteProduct = async (productId) => {
    Swal.fire({
      title: "Delete Product?",
      text: "Are you sure you want to delete this product?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteProduct(productId);
          setProducts((prev) => prev.filter((p) => p._id !== productId));
          Swal.fire({
            icon: "success",
            title: "Deleted",
            text: "Product deleted successfully",
          });
        } catch (error) {
          console.log(error.response?.data || error.message);
          Swal.fire({
            icon: "error",
            title: "Error",
            text: "Failed to delete product",
          });
        }
      }
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditForm({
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
  };

  return (
    <div className="products-page">
      <div className="top-bar">
        <div>
          <p className="admin-eyebrow">Catalog</p>
          <h2 className="admin-page-title">Products</h2>
        </div>

        <div className="btn-group">
          <Link to="/dash/add-product">
            <button className="add-btn">+ Add Product</button>
          </Link>
        </div>
      </div>

      {editingId && (
        <div className="modal-overlay">
          <div className="modal-content edit-modal">
            <div className="modal-header">
              <h2>Edit Product</h2>
              <button className="close-btn" onClick={handleCancelEdit}>
                ✕
              </button>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>Product Title/Name</label>
                <input
                  name="title"
                  value={editForm.title}
                  onChange={handleEditChange}
                />
              </div>

              <div className="form-group">
                <label>Product Price</label>
                <input
                  name="price"
                  value={editForm.price}
                  onChange={handleEditChange}
                />
              </div>

              <div className="form-group">
                <label>Sale Price</label>
                <input
                  name="salePrice"
                  value={editForm.salePrice}
                  onChange={handleEditChange}
                />
              </div>

              <div className="form-group">
                <label>Product Quantity</label>
                <input
                  type="number"
                  name="quantity"
                  value={editForm.quantity}
                  onChange={handleEditChange}
                />
              </div>

              <div className="form-group">
                <label>Category</label>
                <select name="category" value={editForm.category} onChange={handleEditChange}>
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
                <select name="offer" value={editForm.offer} onChange={handleEditChange}>
                  <option value="">No offer</option>
                  <option value="10% OFF">10% OFF</option>
                  <option value="20% OFF">20% OFF</option>
                  <option value="Buy 1 Get 1">Buy 1 Get 1</option>
                </select>
              </div>
            </div>

            <div className="form-group full">
              <label>Product Description</label>
              <textarea
                rows="4"
                name="description"
                value={editForm.description}
                onChange={handleEditChange}
              />
            </div>

            <div className="form-group full">
              <label>Image Upload</label>
              <div className="upload-box">
                <input type="file" accept="image/*" onChange={inputEditFile} />
              </div>
              {imageName && <p className="muted-cell">Image: {imageName}</p>}
            </div>

            <div className="modal-actions">
              <button className="cancel-btn" onClick={handleCancelEdit}>
                Cancel
              </button>
              <button className="save-btn" onClick={handleSaveEdit}>
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="table-card">
        <table className="product-table">
          <thead>
            <tr>
              <th>Image</th>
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
                <td colSpan="8" className="empty">
                  No products available
                </td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p._id}>
                  <td>
                    {p.image ? (
                      <img className="admin-product-image" src={p.image} alt={p.title} />
                    ) : (
                      <span className="image-placeholder">No image</span>
                    )}
                  </td>

                  <td className="product-name">{p.title}</td>
                  <td>{p.category?.title || "Uncategorized"}</td>
                  <td>Rs {p.price}</td>
                  <td>Rs {p.salePrice || p.price}</td>
                  <td>{p.quantity}</td>

                  <td className="actions">
                    <button className="edit-btn" onClick={() => handleEditClick(p)}>
                      edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDeleteProduct(p._id)}
                    >
                      delete
                    </button>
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
