import { NotificationRepository } from "../repositories/NotificationRepository";


export class NotificationService {
    private static instance: NotificationService
    private notificationRepo = new NotificationRepository()

    static getInstance() {
        if (!this.instance) {
            this.instance = new NotificationService()
        }
        return this.instance
    }

    addNotification(data: any) {
        console.log(data)
        return this.notificationRepo.addNotification(data)
    }

    async getNotification(userId: number) {
        return await this.notificationRepo.getNotification(userId)
    }

    async readNotification(id: number) {
        const notificationId = await this.notificationRepo.findNotificationById(id)
        return await this.notificationRepo.readNotification(id)
    }

    async readAllNotification(userId: number) {
        return await this.notificationRepo.readAllNotification(userId)
    }
}