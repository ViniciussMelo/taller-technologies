import { Router } from 'express';

import { TaskController } from '../../modules/task/task.controller';

const taskController = new TaskController();
const taskRoute = Router();

taskRoute.post('/', taskController.create.bind(taskController));
taskRoute.get('/', taskController.getAll.bind(taskController));
taskRoute.get('/:id', taskController.getById.bind(taskController));
taskRoute.put('/:id', taskController.update.bind(taskController));
taskRoute.delete('/:id', taskController.delete.bind(taskController));

export { taskRoute }