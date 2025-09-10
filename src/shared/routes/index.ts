import { Router } from 'express';

import { authRoutes } from './auth.route'
import { taskRoute } from './task.route';

const router = Router();
router.use('/api/v1/auth', authRoutes)
router.use('/api/v1/tasks', taskRoute)

export { router }