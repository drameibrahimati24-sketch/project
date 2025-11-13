import express from 'express';
import { getProducts, getProductById } from '../../controllers/api/products.controller.js';

const router = express.Router();

// GET /api/product -> all products
router.get('/', getProducts);

// GET /api/product/:id -> single product
router.get('/:id', getProductById);

export default router;
