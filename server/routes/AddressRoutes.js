const express = require("express");

const {
  postaddress,
  getaddress,
  setDefaultAddress,
  updateAddress,
  deleteAddress,
} = require("../controllers/AddressController");

const router = express.Router();

router.post("/", postaddress);
router.get("/:userId", getaddress);
router.put("/:addressId", updateAddress);
router.put("/:addressId/default", setDefaultAddress);
router.delete("/:addressId", deleteAddress);

module.exports = router;