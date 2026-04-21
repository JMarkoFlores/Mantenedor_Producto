const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const productController = require('../controllers/productController');

const validateProduct = [
  body('sku').notEmpty().isLength({ min: 3, max: 50 }),
  body('nombre').notEmpty().isLength({ min: 2, max: 100 }),
  body('categoria').notEmpty(),
  body('precio_compra').isDecimal({ min: 0 }),
  body('precio_venta').isDecimal({ min: 0 }),
  body('stock_actual').isInt({ min: 0 }),
  body('stock_minimo').isInt({ min: 0 }),
  body('proveedor').notEmpty()
];

router.get('/products', productController.getAllProducts);
router.get('/products/:id', productController.getProductById);
router.post('/products', validateProduct, productController.createProduct);
router.put('/products/:id', validateProduct, productController.updateProduct);
router.delete('/products/:id', productController.deleteProduct);
router.get('/dashboard/stats', productController.getDashboardStats);
router.get('/categories', productController.getCategories);

module.exports = router;
