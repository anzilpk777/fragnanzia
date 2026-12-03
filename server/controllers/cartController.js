const Cart = require("../models/CartModel");
const Product = require("../models/FragModels");

exports.addToCart = async (req, res) => {
  try {
    const { userId, productId, title, price, salePrice, image, qty } = req.body;
    const quantity = Number(qty) > 0 ? Number(qty) : 1;

    if (!userId || !productId) {
      return res.status(400).json({ message: "User and product are required" });
    }

    const product = await Product.findById(productId, "quantity").lean();

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const availableStock = Number(product.quantity) || 0;
    const existingItem = await Cart.findOne({ userId, productId });
    const nextQty = (existingItem?.qty || 0) + quantity;

    if (nextQty > availableStock) {
      return res.status(400).json({
        message: `Only ${availableStock} item${availableStock === 1 ? "" : "s"} available in stock`,
      });
    }

    if (existingItem) {
      existingItem.qty = nextQty;
      existingItem.stockQuantity = availableStock;
      await existingItem.save();
      return res.json(existingItem);
    }

    const newItem = await Cart.create({
      userId,
      productId,
      title,
      price,
      salePrice,
      image,
      stockQuantity: availableStock,
      qty: quantity,
    });

    res.status(201).json(newItem);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error adding to cart" });
  }
};

exports.getCart = async (req, res) => {
  try {
    const items = await Cart.find({ userId: req.params.userId }).lean();
    const productIds = items.map((item) => item.productId).filter(Boolean);
    const products = await Product.find({ _id: { $in: productIds } }, "quantity").lean();
    const productStockMap = new Map(
      products.map((product) => [String(product._id), product.quantity])
    );

    const itemsWithStock = items.map((item) => ({
      ...item,
      stockQuantity: productStockMap.get(String(item.productId)) ?? item.stockQuantity,
    }));

    res.json(itemsWithStock);
  } catch (err) {
    res.status(500).json({ message: "Error fetching cart" });
  }
};

exports.updateCart = async (req, res) => {
  try {
    const qty = Number(req.body.qty);

    if (!qty || qty < 1) {
      return res.status(400).json({ message: "Quantity must be at least 1" });
    }

    const cartItem = await Cart.findById(req.params.id);

    if (!cartItem) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    const product = await Product.findById(cartItem.productId, "quantity").lean();

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const availableStock = Number(product.quantity) || 0;

    if (qty > availableStock) {
      return res.status(400).json({
        message: `Only ${availableStock} item${availableStock === 1 ? "" : "s"} available in stock`,
      });
    }

    cartItem.qty = qty;
    cartItem.stockQuantity = availableStock;
    await cartItem.save();

    res.json(cartItem);
  } catch (err) {
    res.status(500).json({ message: "Error updating cart" });
  }
};

exports.deleteCartItem = async (req, res) => {
  try {
    const item = await Cart.findByIdAndDelete(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    res.json({ message: "Item removed" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting item" });
  }
};
