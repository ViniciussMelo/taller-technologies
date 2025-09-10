import { Router } from 'express';
import { AuthController } from '../../modules/auth/auth.controller';

const authController = new AuthController();
const authRoutes = Router();

authRoutes.post('/login', authController.login.bind(authController));

export { authRoutes }