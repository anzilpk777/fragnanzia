const express = require('express');
const {postcategory, getcategory} = require('../controllers/categoryController');
const router = express.Router()





router.post('/',postcategory)
router.get('/',getcategory)

module.exports = router