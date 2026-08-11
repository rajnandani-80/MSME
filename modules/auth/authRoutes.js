import express from 'express';
const authRoutes = express.Router();

import {
    authenticate,
    authorize
} from '../../middleware/authMiddleware.js';

import {
    userLogin,
    refreshToken,
    userLogout,
    setPassword
} from './authController.js';

// Login - /auth/login
authRoutes.post('/login', userLogin);

// Refresh Token - /auth/refresh-token
authRoutes.post('/refresh-token', authenticate, refreshToken);

// Logout - /auth/logout
authRoutes.post('/logout', authenticate, userLogout);

// Set Password - /auth/set-password
authRoutes.post('/set-password', setPassword);

export default authRoutes;