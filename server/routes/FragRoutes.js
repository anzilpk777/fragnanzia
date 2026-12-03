const express = require('express');
const {postproducts, getProducts, getProductById, updateProduct, deleteProduct} = require('../controllers/AdminController');
const router = express.Router()




router.post("/",postproducts)
router.get("/", getProducts);
router.get("/:id", getProductById);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

module.exports = router
