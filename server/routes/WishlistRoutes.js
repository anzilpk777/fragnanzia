const express = require("express");
const {
  addToWishlist,
  getWishlist,
  removeFromWishlist,
} = require("../controllers/WishlistController");

const router = express.Router();

router.get("/:userId", getWishlist);
router.post("/", addToWishlist);
router.delete("/:userId/:productId", removeFromWishlist);

module.exports = router;
