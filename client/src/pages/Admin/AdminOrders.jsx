import React, { useEffect, useState } from "react";
import "../../style/dashboard.css";
import Swal from "sweetalert2";
import { getOrders, updateOrderStatus } from "../../services/admin-api-services/AdminService";

const deliveryStatuses = [
  "Pending",
  "Processing",
  "Shipped",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
  "Returned",
  "Failed Delivery",
];

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  const fetchOrders = async () => {
    setLoading(true);

    try {
      const res = await getOrders();
      setOrders(Array.isArray(res) ? res : []);
    } catch (error) {
      console.log(error.response?.data || error.message);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, deliveryStatus) => {
    setUpdatingOrderId(orderId);

    try {
      const updatedOrder = await updateOrderStatus(orderId, deliveryStatus);

      setOrders((previous) =>
        previous.map((order) => (order._id === orderId ? updatedOrder : order))
      );

      Swal.fire({
        icon: "success",
        title: "Order Updated",
        text: `Delivery status changed to ${deliveryStatus}.`,
        timer: 1400,
        showConfirmButton: false,
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: error.response?.data?.message || "Could not update order status.",
      });
    } finally {
      setUpdatingOrderId(null);
    }
  };

  return (
    <div className="products-page">
      <div className="top-bar">
        <div>
          <p className="admin-eyebrow">Sales</p>
          <h2 className="admin-page-title">Orders</h2>
        </div>
        {/* <button className="light-btn" type="button" onClick={fetchOrders}> */}
          {/* Refresh */}
        {/* </button> */}
      </div>

      <div className="table-card">
        <table className="product-table admin-orders-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Product</th>
              <th>Customer</th>
              <th>Quantity</th>
              <th>Total</th>
              <th>Payment</th>
              <th>Delivery</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="7" className="empty">
                  Loading orders...
                </td>
              </tr>
            ) : orders.length === 0 ? (
              <tr>
                <td colSpan="7" className="empty">
                  No orders available
                </td>
              </tr>
            ) : (
              orders.map((order) => {
                const orderItems = Array.isArray(order.orderItems)
                  ? order.orderItems
                  : order.orderItems
                    ? [order.orderItems]
                    : [];

                return orderItems.map((item, index) => {
                  const product = item.product || {};
                  const productTitle = product.title || "Product";
                  const productImage = product.image;
                  const customerName = order.user?.name || order.user?.email || "Customer";

                  return (
                    <tr key={`${order._id}-${index}`}>
                      {index === 0 && (
                        <td rowSpan={orderItems.length}>
                          <strong>#{order._id.slice(-8)}</strong>
                          <p className="muted-cell">
                            {new Date(order.createdAt).toLocaleDateString("en-IN")}
                          </p>
                        </td>
                      )}

                      <td>
                        <div className="admin-order-product">
                          {productImage ? (
                            <img className="admin-product-image" src={productImage} alt={productTitle} />
                          ) : (
                            <span className="image-placeholder">No image</span>
                          )}
                          <span>{productTitle}</span>
                        </div>
                      </td>

                      {index === 0 && (
                        <>
                          <td rowSpan={orderItems.length}>{customerName}</td>
                        </>
                      )}

                      <td>{item.quantity || 1}</td>

                      {index === 0 && (
                        <>
                          <td rowSpan={orderItems.length}>Rs {order.totalPrice || order.totalAmount || 0}</td>
                          <td rowSpan={orderItems.length}>{order.paymentStatus || "Pending"}</td>
                          <td rowSpan={orderItems.length}>
                            <select
                              className="order-status-select"
                              value={order.deliveryStatus || "Pending"}
                              onChange={(event) => handleStatusChange(order._id, event.target.value)}
                              disabled={updatingOrderId === order._id}
                            >
                              {deliveryStatuses.map((status) => (
                                <option key={status} value={status}>
                                  {status}
                                </option>
                              ))}
                            </select>
                            {order.isReturned && (
                              <div
                                className="admin-return-info"
                                style={{
                                  marginTop: "8px",
                                  fontSize: "11px",
                                  color: "#d9534f",
                                  lineHeight: "1.3",
                                  background: "#fff5f5",
                                  border: "1px solid #fcd2d2",
                                  borderRadius: "4px",
                                  padding: "6px"
                                }}
                              >
                                <strong>Reason:</strong> {order.returnReason || "Other"}
                                <br />
                                <strong>Status:</strong> {order.returnStatus || "Requested"}
                              </div>
                            )}
                          </td>
                        </>
                      )}
                    </tr>
                  );
                });
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminOrders;
