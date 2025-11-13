// Users API routes 
import express from 'express';
import {
    getUsers,
    getUserById,
    createUser
} from '../../controllers/api/users.controller.js';

const router = express.Router();

router.get('/', getUsers);
router.get('/:id', getUserById);
router.post('/', createUser);

export default router;
