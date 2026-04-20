const express = require('express');
const {postproducts, getProducts, getProductById} = require('../controllers/AdminController');
const router = express.Router()




router.post("/",postproducts)
router.get("/", getProducts);
router.get("/:id", getProductById);

module.exports = router
