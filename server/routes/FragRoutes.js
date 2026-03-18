const express = require('express');
const {postproducts, getProducts} = require('../controllers/AdminController');
const router = express.Router()




router.post("/",postproducts)
router.get("/", getProducts);

module.exports = router