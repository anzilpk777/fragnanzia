const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // User who owns the address
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  type: { type: String, default: "Home" },
  fullName: { type: String },
  name: { type: String },
  phone: { type: String },
  street: { type: String },
  address: { type: String },
  city: { type: String },
  state: { type: String },
  zip: { type: String },
  pincode: { type: String },
  country: { type: String },
  landmark: { type: String },
  altPhone: { type: String },
  isDefault: { type: Boolean, default: false }, // If this is the user's default address
},
  { timestamps: true });
module.exports = {
  Address: mongoose.model("Address", addressSchema),
};
