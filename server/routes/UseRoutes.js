const express = require("express");
const protect = require("../middlewares/CheckAuth");
const { register, home, login, getUsers } = require("../controllers/AuthController");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/home", protect, home);
router.get("/users", getUsers);

module.exports = router;
