import { Router } from 'express';
import { body } from 'express-validator';
import { register, login, getProfile, updateProfile, changePassword } from '../controllers/authController.js';
import protect from '../middleware/auth.js';

const authRoute = Router();

const registerValidation = [
    body('username').trim().isLength({ min: 3 }).withMessage('Username must be at least 3 characters long'),
    body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email address'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
]

const loginValidation = [
    body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email address'),
    body('password').notEmpty().withMessage('Password is required'),
]

authRoute.post('/register', registerValidation, register);
authRoute.post('/login', loginValidation, login);

authRoute.get('/profile', protect, getProfile);
authRoute.put('/profile', protect, updateProfile);
authRoute.put('/change-password', protect, changePassword);

export default authRoute;