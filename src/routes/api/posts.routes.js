import express from 'express';
import { getProducts, getProductById } from '../../controllers/api/products.controller.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProductById);

export default router;
