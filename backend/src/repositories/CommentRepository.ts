import { prisma } from "../config/connection/db";

export class CommentRepository {
    async addComment(data: any) {
        return await prisma.comment.create({ data })
    }

    async fetchComments(taskId: string) {
        return await prisma.comment.findMany({
            where: {
                taskId
            },
            orderBy: {
                createdAt: 'desc'
            },
            select: {
                content: true,
                user: {
                    select: {
                        name: true,
                        email: true
                    }
                }
            },
            take: 1
        })
    }
}