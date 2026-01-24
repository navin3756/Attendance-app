import { Router } from 'express';
import * as userController from '../controllers/userController';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();

// GET /api/users - Get all users
router.get('/', authMiddleware, userController.getAllUsers);

// GET /api/users/:id - Get user by ID
router.get('/:id', authMiddleware, userController.getUserById);

// POST /api/users - Create user
router.post('/', authMiddleware, userController.createUser);

// PATCH /api/users/:id - Update user
router.patch('/:id', authMiddleware, userController.updateUser);

// DELETE /api/users/:id - Delete user
router.delete('/:id', authMiddleware, userController.deleteUser);

export default router;
