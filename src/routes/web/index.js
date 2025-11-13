import express from 'express';
import homeRoutes from './home.routes.js';
import aboutRoutes from './about.routes.js';
const router = express.Router();

router.use('/', homeRoutes);
router.use('/about', aboutRoutes);

export default router;
