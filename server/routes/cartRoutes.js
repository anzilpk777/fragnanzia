const express = require("express");
const router = express.Router();
const cartController = require("../controllers/cartController");

router.post("/", cartController.addToCart);
router.get("/:userId", cartController.getCart);
router.put("/:id", cartController.updateCart);
router.delete("/:id", cartController.deleteCartItem);

module.exports = router;