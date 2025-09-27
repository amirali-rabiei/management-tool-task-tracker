import { Request, Response } from 'express'
import { TaskService } from "../services/TaskService";
import jwt, { JwtPayload } from "jsonwebtoken";
import { AppError } from "../middlewares/errors";
import { TaskInput } from "../validation/task.schema";

const taskService = TaskService.getInstance()

export class TaskController {
    static async createTask(req: Request, res: Response) {
        try {

            const userId = (jwt.decode(req.cookies.refreshToken) as JwtPayload)?.id
            const { title, description, status, priority, dueDate }: TaskInput = req.body
            const projectId = Number(req.params.id)
            const data = {
                title,
                description,
                status,
                priority,
                dueDate,
                userId,
                projectId
            }

            await taskService.createTask(data)

            return res.status(201).json({ message: "task created" })


        } catch (err: unknown) {
            const error = err as Error
            if (error instanceof AppError) {
                res.status(error.status).json({ error: error.message })
            }
        }
    }

    static async updateTask(req: Request, res: Response) {
        try {
            const taskId = String(req.params.id)
            const { title, description, status, priority, dueDate } = req.body

            const data = { title, description, status, priority, dueDate }

            const result = await taskService.updateTaskById(taskId, data)
            return res.status(200).json(result)

        } catch (err: unknown) {
            this.handleError(res, err)
        }
    }

    static async deleteTask(req: Request, res: Response) {
        try {

            const taskId = String(req.params.id)

            await taskService.deleteTask(taskId)
            return res.status(200).json({ message: 'Task deleted' })

        } catch (err: unknown) {
            this.handleError(res, err)
        }
    }

    static async getTask(req: Request, res: Response) {
        try {
            const taskId = String(req.params.taskId)

            const result = await taskService.getTasksById(taskId)
            return res.status(200).json(result)

        } catch (err: unknown) {
            const error = err as Error
            if (error instanceof AppError) {
                res.status(error.status).json({ error: error.message })
            }
        }
    }

    static async fetchProjectTasks(req: Request, res: Response) {
        try {

            const projectId = Number(req.params.id)

            const result = await taskService.fetchProjectTasks(projectId)
            return res.status(200).json(result)

        } catch (err: unknown) {
            this.handleError(res, err)
        }
    }

    private static handleError(res: Response, err: unknown) {
        const error = err as Error
        if (error instanceof AppError) {
            res.status(error.status).json({ error: error.message })
        } else {
            res.status(500).json({ error: 'Interval Server Error' })
        }
    }
}