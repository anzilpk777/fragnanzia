const Product = require("../models/FragModels");
const { User } = require("../models/signIn");

const getWishlist = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId).populate({
      path: "wishlist",
      populate: {
        path: "category",
      },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(Array.isArray(user.wishlist) ? user.wishlist : []);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addToWishlist = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    if (!userId || !productId) {
      return res.status(400).json({ message: "User and product are required" });
    }

    const [user, product] = await Promise.all([
      User.findById(userId),
      Product.findById(productId),
    ]);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const alreadyInWishlist = user.wishlist.some(
      (item) => item.toString() === productId
    );

    if (!alreadyInWishlist) {
      user.wishlist.push(productId);
      await user.save();
    }

    const updatedUser = await User.findById(userId).populate({
      path: "wishlist",
      populate: {
        path: "category",
      },
    });

    res.status(201).json(Array.isArray(updatedUser.wishlist) ? updatedUser.wishlist : []);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const removeFromWishlist = async (req, res) => {
  try {
    const { userId, productId } = req.params;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.wishlist = user.wishlist.filter((item) => item.toString() !== productId);
    await user.save();

    const updatedUser = await User.findById(userId).populate({
      path: "wishlist",
      populate: {
        path: "category",
      },
    });

    res.json(Array.isArray(updatedUser.wishlist) ? updatedUser.wishlist : []);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
};
