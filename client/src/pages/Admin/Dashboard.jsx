import React, { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  FiBox,
  FiGrid,
  FiList,
  FiLogOut,
  FiMenu,
  FiUsers,
  FiShoppingBag,
  FiPlusSquare,
  FiX,
} from "react-icons/fi";
import "../../style/dashboard.css";
import { getCustomers, getOrders, getProducts } from "../../services/admin-api-services/AdminService";

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [stats, setStats] = useState({
    customers: 0,
    orders: 0,
    products: 0,
  });

  const menuItems = [
    { label: "Dashboard", path: "/dash", icon: FiGrid, end: true },
    { label: "Products", path: "/dash/products", icon: FiShoppingBag },
    { label: "Add Product", path: "/dash/add-product", icon: FiPlusSquare },
    { label: "Categories", path: "/dash/categories", icon: FiList },
    { label: "Customers", path: "/dash/customers", icon: FiUsers },
    { label: "Orders", path: "/dash/orders", icon: FiBox },
  ];

  const closeSidebar = () => setSidebarOpen(false);

  const handleLogout = () => {
    closeSidebar();
    navigate("/login");
  };

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [customers, orders, products] = await Promise.all([
          getCustomers(),
          getOrders(),
          getProducts(),
        ]);

        setStats({
          customers: Array.isArray(customers) ? customers.length : 0,
          orders: Array.isArray(orders) ? orders.length : 0,
          products: Array.isArray(products) ? products.length : 0,
        });
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    };

    loadStats();
  }, []);

  const isDashboardHome = location.pathname === "/dash";

  return (
    <div className="dash-wrapper">
      <button
        className="sidebar-toggle"
        type="button"
        onClick={() => setSidebarOpen(true)}
        aria-label="Open admin menu"
      >
        <FiMenu />
      </button>

      {sidebarOpen && <div className="sidebar-backdrop" onClick={closeSidebar}></div>}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-top">
          <div className="sidebar-brand">
            <span className="brand-mark">F</span>
            <div>
              <h2 className="logo">Fragnanzia</h2>
              <p>Admin Panel</p>
            </div>
          </div>

          <button
            className="sidebar-close"
            type="button"
            onClick={closeSidebar}
            aria-label="Close admin menu"
          >
            <FiX />
          </button>
        </div>

        <nav className="menu">
          {menuItems.map(({ label, path, icon: Icon, end }) => (
            <NavLink
              key={label}
              to={path}
              end={end}
              onClick={closeSidebar}
              className={({ isActive }) => `menu-link ${isActive ? "active" : ""}`}
            >
              <Icon />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <button className="logout-btn" type="button" onClick={handleLogout}>
          <FiLogOut />
          <span>Log Out</span>
        </button>
      </aside>

      <main className="main-content">
        {isDashboardHome && (
          <>
            <div className="admin-header">
              <div>
                <p className="admin-eyebrow">Overview</p>
                <h1>Dashboard</h1>
              </div>
              <button className="light-btn" type="button" onClick={() => navigate("/dash/products")}>
                Manage Products
              </button>
            </div>

            <div className="cards">
              <div className="card">
                <span className="card-label">Registered Customers</span>
                <strong>{stats.customers}</strong>
              </div>

              <div className="card">
                <span className="card-label">Total Orders</span>
                <strong>{stats.orders}</strong>
              </div>

              <div className="card">
                <span className="card-label">Total Products</span>
                <strong>{stats.products}</strong>
              </div>
            </div>

            <div className="dashboard-bottom">
              <div className="sales-box">
                <h3>Store Activity</h3>
                <div className="classic-list">
                  <p><span>Customers</span><strong>{stats.customers}</strong></p>
                  <p><span>Orders</span><strong>{stats.orders}</strong></p>
                  <p><span>Products</span><strong>{stats.products}</strong></p>
                </div>
              </div>

              <div className="product-box">
                <h3>Quick Actions</h3>
                <div className="quick-actions">
                  <button type="button" onClick={() => navigate("/dash/add-product")}>Add Product</button>
                  <button type="button" onClick={() => navigate("/dash/categories")}>Add Category</button>
                  <button type="button" onClick={() => navigate("/dash/customers")}>View Customers</button>
                </div>
              </div>
            </div>
          </>
        )}

        <Outlet />
      </main>
    </div>
  );
};

export default Dashboard;
