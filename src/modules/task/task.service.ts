import { AppError } from '../../shared/error/app.error';

interface ITask {
  id: number;
  title: string,
  description?: string;
  completed: boolean;
}

interface ITaskUpdated {
  title?: string;
  description?: string;
  completed?: boolean;
}

export class TaskService {
  private readonly tasks: Array<ITask> = [];

  create({ title, description }: Partial<ITask>) {
    if (!title) {
      throw new AppError('Invalid title', 400)
    }

    this.tasks.push({
      id: this.tasks.length + 1,
      title,
      description,
      completed: false,
    })
  }

  getAll() {
    return this.tasks;
  }

  getOne(id: number) {
    const foundTask = this.tasks.find((t) => t.id === id);

    if (!foundTask) {
      throw new AppError('Task not found!', 404)
    }

    return foundTask;
  }

  update(id: number, { title, completed, description }: ITaskUpdated) {
    const foundTask = this.tasks.find((t) => t.id === id);

    if (!foundTask) {
      throw new AppError('Task not found!', 404)
    }

    if (typeof completed === 'boolean') {
      foundTask.completed = completed
    }

    if (title) {
      foundTask.title = title
    }

    if (description) {
      foundTask.description = description
    }

    return foundTask
  }

  delete(id: number) {
    const foundTaskIndex = this.tasks.findIndex((t) => t.id === id);

    if (foundTaskIndex === -1) {
      throw new AppError('Task not found!', 404)
    }

    this.tasks.splice(foundTaskIndex, 1);  
  }
}