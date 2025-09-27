import { prisma } from "../config/connection/db";


export class NotificationRepository {
    async addNotification(data: any) {
        return prisma.notification.create({
            data
        })
    }

    async getNotification(userId: number) {
        return await prisma.notification.findMany({
            where: {
                userId: 2
            }
        })
    }

    async readNotification(id: number | undefined) {
        return await prisma.notification.update({
            where: {
                id: id
            },
            data: {
                isRead: true
            }
        })
    }

    async readAllNotification(userId: number) {
        return await prisma.notification.updateMany({
            where: {
                userId,
                isRead: false
            },
            data: {
                isRead: true
            }
        })
    }

    async findNotificationById(id: number) {
        return await prisma.notification.findFirst({ where: { id } })
    }
}