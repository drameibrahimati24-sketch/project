import express from 'express';
import productsRoutes from './products.routes.js';
import usersRoutes from './users.routes.js';
import ordersRoutes from './orders.routes.js';

const router = express.Router();

router.use('/product', productsRoutes);
router.use('/user', usersRoutes);
router.use('/order', ordersRoutes);

export default router;
