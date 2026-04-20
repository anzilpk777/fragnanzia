const express = require("express");
const protect = require("../middlewares/CheckAuth");
const { register, home, login } = require("../controllers/AuthController");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/home", protect, home);

module.exports = router;
