import { prisma } from "../config/connection/db";

export class AttachmentRepository {

    async uploadAttachment(data: any) {
        return await prisma.attachment.create({ data })
    }

    // async getAttachmentById(taskId: string) {
    //     return await prisma.attachment.findFirst({
    //         where: {
    //             taskId
    //         },
    //         select: {
    //             url: true,
    //             taskId: true,
    //             uploadedBy: true,
    //             createdAt: true
    //         }
    //     })
    // }

    async getAttachments(taskId: string) {
        return await prisma.attachment.findMany({
            where: {
                taskId
            },
            select: {
                url: true,
                taskId: true,
                uploadedBy: true,
                createdAt: true
            }
        })
    }
}