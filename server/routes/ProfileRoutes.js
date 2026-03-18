const express = require("express");

const { getprofile, updateprofile } = require("../controllers/ProfileController");

const router = express.Router();

router.get("/:id", getprofile);

router.put("/:id", updateprofile);

module.exports = router;