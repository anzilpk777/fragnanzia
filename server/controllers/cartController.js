const Cart = require("../models/CartModel");

exports.addToCart = async (req, res) => {
  try {
    const { userId, productId, title, price, salePrice, image, qty } = req.body;
    const quantity = Number(qty) > 0 ? Number(qty) : 1;

    if (!userId || !productId) {
      return res.status(400).json({ message: "User and product are required" });
    }

    const existingItem = await Cart.findOne({ userId, productId });

    if (existingItem) {
      existingItem.qty += quantity;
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
    const items = await Cart.find({ userId: req.params.userId });
    res.json(items);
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

    const item = await Cart.findByIdAndUpdate(
      req.params.id,
      { qty },
      { new: true }
    );

    if (!item) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    res.json(item);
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
