import express from 'express';
import { renderAbout } from '../../controllers/web/about.controller.js';

const router = express.Router();
router.get('/', renderAbout);
export default router;
