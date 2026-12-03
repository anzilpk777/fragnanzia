import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import "../../style/dashboard.css";
import {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
} from "../../services/admin-api-services/AdminService";

const AddCategory = () => {
  const [categories, setCategories] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
  });

  const fetchCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(Array.isArray(res) ? res : []);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        // Update existing category
        const response = await updateCategory(editingId, form);
        const updatedCategory = response.category || response;

        setCategories((prev) =>
          prev.map((cat) => (cat._id === editingId ? updatedCategory : cat))
        );

        Swal.fire({
          icon: "success",
          title: "Updated",
          text: "Category updated successfully",
        });
        setEditingId(null);
      } else {
        // Create new category
        const response = await createCategory(form);
        const newCategory = response.category || response;

        setCategories((prev) => [...prev, newCategory]);
        Swal.fire({
          icon: "success",
          title: "Created",
          text: "Category added successfully",
        });
      }

      setDrawerOpen(false);
      setForm({
        title: "",
        description: "",
      });
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to save category",
      });
    }
  };

  const handleEditClick = (category) => {
    setEditingId(category._id);
    setForm({
      title: category.title,
      description: category.description || "",
    });
    setDrawerOpen(true);
  };

  const handleDeleteCategory = async (categoryId) => {
    Swal.fire({
      title: "Delete Category?",
      text: "Are you sure you want to delete this category?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteCategory(categoryId);
          setCategories((prev) => prev.filter((cat) => cat._id !== categoryId));
          Swal.fire({
            icon: "success",
            title: "Deleted",
            text: "Category deleted successfully",
          });
        } catch (error) {
          console.log(error.response?.data || error.message);
          Swal.fire({
            icon: "error",
            title: "Error",
            text: "Failed to delete category",
          });
        }
      }
    });
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
    setEditingId(null);
    setForm({
      title: "",
      description: "",
    });
  };

  const handleAddNewCategory = () => {
    setEditingId(null);
    setForm({
      title: "",
      description: "",
    });
    setDrawerOpen(true);
  };

  return (
    <div className="dashboard-wrapper">
      <div className="top-bar">
        <div>
          <p className="admin-eyebrow">Catalog</p>
          <h2 className="admin-page-title">Categories</h2>
        </div>

        <div className="btn-group">
          <button className="light-btn">Export</button>
          <button className="light-btn">Import</button>
          <button className="add-btn" onClick={handleAddNewCategory}>
            + Add Category
          </button>
        </div>
      </div>

      <div className="filter-bar">
        <input placeholder="Search category" className="filter-input" />
        <button className="filter-btn">Filter</button>
        <button className="reset-btn">Reset</button>
      </div>

      <div className="table-card">
        <table className="product-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Parent Category</th>
              <th>Actions</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {categories.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty">
                  No categories available
                </td>
              </tr>
            ) : (
              categories.map((category) => (
                <tr key={category._id || category.title}>
                  <td>{category.title}</td>
                  <td>{category.description || "No description"}</td>
                  <td>Root</td>
                  <td className="actions">
                    <button
                      className="edit-btn"
                      onClick={() => handleEditClick(category)}
                    >
                      edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDeleteCategory(category._id)}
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

      <div className={`drawer ${drawerOpen ? "open" : ""}`}>
        <div className="drawer-header">
          <h2>{editingId ? "Edit Category" : "Add Category"}</h2>
          <button
            className="drawer-close"
            type="button"
            onClick={handleDrawerClose}
          >
            X
          </button>
        </div>

        <form onSubmit={handleSubmit} className="drawer-form">
          <label>Name</label>
          <input
            name="title"
            placeholder="Category title"
            value={form.title}
            onChange={handleChange}
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            placeholder="Category description"
            value={form.description}
            onChange={handleChange}
            rows="4"
            required
          />

          <div className="drawer-buttons">
            <button type="button" className="cancel-btn" onClick={handleDrawerClose}>
              Cancel
            </button>
            <button type="submit" className="add-btn">
              {editingId ? "Update Category" : "Add Category"}
            </button>
          </div>
        </form>
      </div>

      {drawerOpen && (
        <div className="overlay" onClick={handleDrawerClose}></div>
      )}
    </div>
  );
};

export default AddCategory;
