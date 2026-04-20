const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    orderItems: {
      type: [orderItemSchema],
      validate: {
        validator: (items) => Array.isArray(items) && items.length > 0,
        message: "Order must contain at least one product",
      },
    },
    shippingAddress: { type: mongoose.Schema.Types.ObjectId, ref: "Address", required: true },
    paymentMethod: { type: String, required: true },
    paymentStatus: { type: String, enum: ["Pending", "Paid", "Failed"], default: "Pending" },
    paidAt: { type: Date, default: null },
    totalPrice: { type: Number, required: true },
    balanceTotal: { type: Number, required: true },
    deliveryStatus: {
      type: String,
      enum: [
        "Pending",
        "Processing",
        "Shipped",
        "Out for Delivery",
        "Delivered",
        "Cancelled",
        "Returned",
        "Failed Delivery",
      ],
      default: "Pending",
    },
    deliveredAt: { type: Date },
    isReturned: { type: Boolean, default: false },
    returnReason: {
      type: String,
      enum: [
        "Damaged Product",
        "Wrong Item Received",
        "Defective Product",
        "Item Not as Described",
        "Size/Color Mismatch",
        "Other",
      ],
    },
    returnStatus: {
      type: String,
      enum: ["Requested", "Approved", "Rejected", "Completed"],
      default: "Requested",
    },
    returnedAt: { type: Date },
  },
  { timestamps: true }
);

module.exports = {
  Order: mongoose.model("Order", orderSchema),
};
