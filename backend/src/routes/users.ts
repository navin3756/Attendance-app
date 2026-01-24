import { Router } from 'express';
import * as userController from '../controllers/userController';

const router = Router();

// GET /api/users - Get all users
router.get('/', userController.getAllUsers);

// GET /api/users/:id - Get user by ID
router.get('/:id', userController.getUserById);

// POST /api/users - Create user
router.post('/', userController.createUser);

// PATCH /api/users/:id - Update user
router.patch('/:id', userController.updateUser);

// DELETE /api/users/:id - Delete user
router.delete('/:id', userController.deleteUser);

export default router;
