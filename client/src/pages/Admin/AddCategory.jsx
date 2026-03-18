import React, { useEffect, useState } from "react";
import axios from "axios";
import "../../style/dashboard.css";

const API = "http://localhost:5000/api/category";

const AddCategory = () => {

  const [categories, setCategories] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: ""
  });

  

  useEffect(() => {
    console.log(categories);
  }, [categories]);

  const handleChange = (e) => {
    // const { name, value, type, checked } = e.target;
    // setForm({
    //   ...form,
    //   [name]: type === "checkbox" ? checked : value
    // });
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    // console.log(form);

  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // console.log(form);

    try {
      const response = await axios.post(API, form);
      // alert(response.data.message)
      console.log(response.data);
      
      setCategories(prev=>([...prev,response.data]))
      // fetchCategories();
      setDrawerOpen(false);
      setForm({
        title: "",
        description: "",

      });
    } catch (error) {
      console.log(error.response.data.message);
    }
  };

  return (
    <div className="dashboard-wrapper">

      {/* TOP BAR */}
      <div className="top-bar">
        <div className="btn-group">
          <button className="light-btn">Export</button>
          <button className="light-btn">Import</button>
        </div>

        <button className="add-btn" onClick={() => setDrawerOpen(true)}>
          + Add Category
        </button>
      </div>

      {/* FILTER BAR */}
      <div className="filter-bar">
        <input placeholder="Search category" className="filter-input" />
        <select className="filter-select"><option>Category</option></select>
        <select className="filter-select"><option>Price</option></select>
        <button className="filter-btn">Filter</button>
        <button className="reset-btn">Reset</button>
      </div>

      {/* TABLE */}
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
                <td colSpan="5" className="empty">No categories available</td>
              </tr>
            ) : (
              categories.map((c) => (
                <tr >
                  <td>{c.title}</td>
                  <td>{c.description}</td>

                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>



      {/* RIGHT DRAWER */}
      <div className={`drawer ${drawerOpen ? "open" : ""}`}>
        <div className="drawer-header">
          <h2>Add Category</h2>
          <button onClick={() => setDrawerOpen(false)}>✕</button>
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
            placeholder="Category Description"
            value={form.description}
            onChange={handleChange}
            rows="4"
            required
          />

          {/* <label>Parent Category</label>
          <input
            name="parentCategory"
            value={form.parentCategory}
            onChange={handleChange}
          />

          <div className="variant-row">
            <label>Variant</label>
            <input
              type="checkbox"
              name="variant"
              checked={form.variant}
              onChange={handleChange}
            />
          </div> */}

          <div className="drawer-buttons">
            <button type="button" className="cancel-btn" onClick={() => setDrawerOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="add-btn">
              Add Category
            </button>
          </div>

        </form>
      </div>

      {drawerOpen && <div className="overlay" onClick={() => setDrawerOpen(false)}></div>}

    </div>
  );
};

export default AddCategory;