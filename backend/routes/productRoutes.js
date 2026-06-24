const express = require('express');
const router = express.Router();
const { getProducts } = require('../controllers/productController');

// Route for getting products
router.get('/', getProducts);

module.exports = router;
