import React, { useEffect, useState } from "react";
import "../../style/dashboard.css";
import { getCustomers } from "../../services/admin-api-services/AdminService";

const AdminCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCustomers = async () => {
    setLoading(true);

    try {
      const res = await getCustomers();
      setCustomers(Array.isArray(res) ? res : []);
    } catch (error) {
      console.log(error.response?.data || error.message);
      setCustomers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  return (
    <div className="products-page">
      <div className="top-bar">
        <div>
          <p className="admin-eyebrow">People</p>
          <h2 className="admin-page-title">Customers</h2>
        </div>
        <button className="light-btn" type="button" onClick={fetchCustomers}>
          Refresh
        </button>
      </div>

      <div className="table-card">
        <table className="product-table admin-customers-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Login Method</th>
              <th>Joined</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="empty">
                  Loading customers...
                </td>
              </tr>
            ) : customers.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty">
                  No customers available
                </td>
              </tr>
            ) : (
              customers.map((customer) => (
                <tr key={customer._id}>
                  <td>
                    <div className="admin-customer">
                      {customer.image ? (
                        <img className="customer-avatar" src={customer.image} alt={customer.name} />
                      ) : (
                        <span className="customer-avatar">{customer.name?.charAt(0) || "C"}</span>
                      )}
                      <span>{customer.name || "Customer"}</span>
                    </div>
                  </td>
                  <td>{customer.email || "Not provided"}</td>
                  <td>{customer.phone || "Not provided"}</td>
                  <td>{customer.loginMethod || "local"}</td>
                  <td>
                    {customer.createdAt
                      ? new Date(customer.createdAt).toLocaleDateString("en-IN")
                      : "Not available"}
                  </td>
                  <td>
                    <span className={`status ${customer.isActive === false ? "inactive" : "active"}`}>
                      {customer.isActive === false ? "Inactive" : "Active"}
                    </span>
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

export default AdminCustomers;
