import React from "react";
import { Outlet, Link } from "react-router-dom";
import "../../style/dashboard.css";

const Dashboard = () => {
  return (
   <div className="dash-wrapper">
      <aside className="sidebar">
        <h2 className="logo">Dashtar</h2>

        <nav className="menu">
          <p onClick={() => navigate("/dash")}>Dashboard</p>
          <p onClick={() => navigate("/dash/products")}>Products</p>
          <p onClick={() => navigate("/dash/categories")}>Categories</p>
          <p onClick={() => navigate("/dash/offers")}>Offers</p>
          <p onClick={() => navigate("/dash/customers")}>Customers</p>
          <p onClick={() => navigate("/dash/orders")}>Orders</p>
        </nav>

        <button className="logout-btn">Log Out</button>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <main className="main-content">

        {/* TOP CARDS */}
        <div className="cards">
          <div className="card">
            <h4>Total Users</h4>
            <p>$ 37906</p>
          </div>

          <div className="card">
            <h4>Total Orders</h4>
            <p>$ 46776</p>
          </div>

          <div className="card">
            <h4>Total Product</h4>
            <p>$ 1932</p>
          </div>
        </div>

        {/* BOTTOM SECTION */}
        <div className="dashboard-bottom">
          <div className="sales-box">
            <h3>Weekly Sales</h3>
            <div className="graph-placeholder"></div>
          </div>

          <div className="product-box">
            <h3>Best Selling Products</h3>
          </div>
        </div>

        {/* NESTED ROUTES */}
        <Outlet />
      </main>
    </div>
  );
};

export default Dashboard;
