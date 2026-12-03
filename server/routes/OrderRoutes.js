const express = require("express");
const { createOrder, getAllOrders, getOrdersByUser, updateOrderStatus } = require("../controllers/OrderController");

const router = express.Router();

router.post("/", createOrder);
router.get("/", getAllOrders);
router.put("/:orderId/status", updateOrderStatus);
router.get("/:userId", getOrdersByUser);

module.exports = router;
