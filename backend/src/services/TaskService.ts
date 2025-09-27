import { Itask, Priority } from './../interfaces/task.interface';
import { Status } from "../interfaces/task.interface"
import { TaskRepository } from "../repositories/TaskRepository"
import { AppError } from '../middlewares/errors';
import { TaskInput, TaskSchema } from '../validation/task.schema';

export class TaskService {
    private static instance: TaskService
    private taskRepo = new TaskRepository()

    static getInstance() {
        if (!this.instance) {
            this.instance = new TaskService()
        }
        return this.instance
    }

    async createTask(data: TaskInput) {

        const parsed = TaskSchema.safeParse(data)
        if (!parsed.success) {
            throw new AppError(422, parsed.error.message)
        }
        return await this.taskRepo.taskCreate(data)
    }

    async updateTaskById(taskId: string, data: any) {
        return this.taskRepo.updateTask(taskId, data)
    }

    async deleteTask(taskId: string) {
        return this.taskRepo.deleteTask(taskId)
    }

    async getTasksById(taskId: string) {
        return this.taskRepo.getTasksById(taskId)
    }

    async fetchProjectTasks(projectId: number) {
        return this.taskRepo.fetchTasks(projectId)
    }
}