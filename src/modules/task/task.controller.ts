import { Request, Response } from 'express';

import { TaskService } from './task.service';

export class TaskController {
  private taskService: TaskService;

  constructor() {
    this.taskService = new TaskService()
  }

  create(req: Request, res: Response) {
    const { title, description } = req.body;

    this.taskService.create({ title, description })

    return res.status(201).send();
  }

  getAll(req: Request, res: Response) {
    const tasks = this.taskService.getAll()

    return res.status(200).json({ tasks }).end()
  }

  getById(req: Request, res: Response) {
    const { id } = req.params

    const task = this.taskService.getOne(+id);
    return res.status(200).json({task}).end()
  }

  update(req: Request, res: Response) {
    const { id } = req.params
    const { description, completed, title } = req.body;

    this.taskService.update(+id, {description, completed, title})

    return res.status(200).end()
  }

  delete(req: Request, res: Response) {
    const { id } = req.params

    this,this.taskService.delete(+id)

    return res.status(200).end()

  }
}