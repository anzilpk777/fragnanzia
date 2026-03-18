const express = require("express");

const { postaddress, getaddress } = require("../controllers/AddressController");

const router = express.Router();

router.post("/", postaddress);

router.get("/:userId", getaddress);

module.exports = router;