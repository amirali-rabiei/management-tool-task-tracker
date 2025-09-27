import { decode, JwtPayload } from 'jsonwebtoken';
import { Request, Response } from 'express';
import { NotificationService } from '../services/NotificationService';
import { AppError } from '../middlewares/errors';


const notificationService = NotificationService.getInstance()

export class NotificationController {

    static async getNotification(req: Request, res: Response) {
        try {

            const userId = Number((decode(req.cookies.refreshToken) as JwtPayload)?.id)
            const result = await notificationService.getNotification(userId)
            return res.status(200).json(result)

        } catch (err: unknown) {
            this.handleError(res, err)
        }
    }

    static async readNotification(req: Request, res: Response) {
        try {

            const id = req.body.id

            const result = await notificationService.readNotification(id)
            return res.status(200).json(result)

        } catch (err: unknown) {
            this.handleError(res, err)

        }
    }
    
    static async readAllNotification(req: Request, res: Response) {
        try {

            const userId = Number((decode(req.cookies.refreshToken) as JwtPayload)?.id)
            const result = await notificationService.readAllNotification(userId)
            return res.status(200).json(result)

        } catch (err: unknown) {
            this.handleError(res, err)
        }
    }

    private static handleError(res: Response, err: unknown) {
        const error = err as Error
        if (error instanceof AppError) {
            return res.status(error.status).json({ error: error.message })
        } else {
            return res.status(500).json({ error: 'Interval Server Error' })
        }
    }
}