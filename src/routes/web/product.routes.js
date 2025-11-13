import express from 'express';
import { renderProductDetail } from '../../controllers/web/product.controller.js';

const router = express.Router();

router.get('/:id', renderProductDetail);

export default router;
