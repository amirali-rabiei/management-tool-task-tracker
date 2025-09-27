import { prisma } from "../config/connection/db";
import { TaskInput } from "../validation/task.schema";

export class TaskRepository {
    async taskCreate(data: TaskInput) {
        return await prisma.task.create({ data })
    }

    async getTasksById(taskId: string) {
        return await prisma.task.findFirst({ where: { id: taskId } })
    }

    async updateTask(taskId: string, data: any) {
        return await prisma.task.update({
            where: {
                id: taskId
            },
            data
        })
    }

    async deleteTask(taskId: string) {
        return await prisma.task.delete({ where: { id: taskId } })
    }

    async fetchTasks(id: number) {
        return await prisma.task.findMany({ where: { projectId: id } })
    }
}