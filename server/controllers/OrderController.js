const { Order } = require("../models/OrderModel");
const Cart = require("../models/CartModel");

const getItemProductId = (item) => item.productId || item.product;
const getItemQuantity = (item) => {
  const quantity = Number(item.qty || item.quantity);
  return quantity > 0 ? quantity : 1;
};
const getItemPrice = (item) => Number(item.salePrice || item.price || 0);

const createOrder = async (req, res) => {
  try {
    const {
      userId,
      user,
      items,
      address,
      shippingAddress,
      totalAmount,
      paymentMethod,
    } = req.body;

    const owner = userId || user;
    const selectedAddress = shippingAddress || address?._id || address;

    if (!owner || !Array.isArray(items) || items.length === 0 || !selectedAddress) {
      return res.status(400).json({ message: "Order details are incomplete" });
    }

    const orderPayloads = items.map((item) => {
      const productId = getItemProductId(item);
      const quantity = getItemQuantity(item);
      const itemTotal = getItemPrice(item) * quantity || Number(totalAmount || 0);

      return {
        user: owner,
        orderItems: [
          {
            product: productId,
            quantity,
          },
        ],
        shippingAddress: selectedAddress,
        paymentMethod: paymentMethod || "Google Pay",
        totalPrice: itemTotal,
        balanceTotal: itemTotal,
      };
    });

    if (orderPayloads.some((order) => !order.orderItems[0].product)) {
      return res.status(400).json({ message: "Every order item must include a product" });
    }

    const orders = await Order.insertMany(orderPayloads);
    const orderedProductIds = items.map(getItemProductId).filter(Boolean);

    if (orderedProductIds.length > 0) {
      await Cart.deleteMany({
        userId: owner,
        productId: { $in: orderedProductIds },
      });
    }

    const savedOrders = await Order.find({ _id: { $in: orders.map((order) => order._id) } })
      .populate("orderItems.product")
      .populate("shippingAddress");

    res.status(201).json(savedOrders.length === 1 ? savedOrders[0] : savedOrders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getOrdersByUser = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.params.userId })
      .populate("orderItems.product")
      .populate("shippingAddress")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email phone")
      .populate("orderItems.product")
      .populate("shippingAddress")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { deliveryStatus } = req.body;

    const allowedStatuses = [
      "Pending",
      "Processing",
      "Shipped",
      "Out for Delivery",
      "Delivered",
      "Cancelled",
      "Returned",
      "Failed Delivery",
    ];

    if (!allowedStatuses.includes(deliveryStatus)) {
      return res.status(400).json({ message: "Invalid delivery status" });
    }

    const updatePayload = { deliveryStatus };

    if (deliveryStatus === "Delivered") {
      updatePayload.deliveredAt = new Date();
    }

    if (deliveryStatus === "Returned") {
      updatePayload.isReturned = true;
      updatePayload.returnReason = req.body.returnReason || "Other";
      updatePayload.returnStatus = "Requested";
      updatePayload.returnedAt = new Date();
    }

    const order = await Order.findByIdAndUpdate(
      req.params.orderId,
      updatePayload,
      { new: true }
    )
      .populate("user", "name email phone")
      .populate("orderItems.product")
      .populate("shippingAddress");

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createOrder, getOrdersByUser, getAllOrders, updateOrderStatus };
