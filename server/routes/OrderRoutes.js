const express = require("express");
const { createOrder, getOrdersByUser } = require("../controllers/OrderController");

const router = express.Router();

router.post("/", createOrder);
router.get("/:userId", getOrdersByUser);

module.exports = router;
