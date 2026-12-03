const express = require('express');
const {postcategory, getcategory, updateCategory, deleteCategory} = require('../controllers/categoryController');
const router = express.Router()





router.post('/',postcategory)
router.get('/',getcategory)
router.put('/:id', updateCategory)
router.delete('/:id', deleteCategory)

module.exports = router