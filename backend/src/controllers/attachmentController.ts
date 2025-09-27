import { JwtPayload, decode } from 'jsonwebtoken';
import { Request, Response } from 'express';
import { AttachmentService } from '../services/AttachmentService';
import { ProjectMemberRepository } from '../repositories/ProjectMemberRepository';
import { TaskRepository } from '../repositories/TaskRepository';
import { AttachmentRepository } from '../repositories/AttachmentRepository';
import { AppError } from '../middlewares/errors';

const attachmentService = AttachmentService.getInstance()


export class AttachmentController {

    static async uploadAttachment(req: Request, res: Response) {
        try {
            const userId = Number((decode(req.cookies.refreshToken) as JwtPayload)?.id)
            const taskId = req.params.taskId
            const { fileName } = req.body
            const file = req.file

            const data = {
                fileName,
                userId,
                taskId,
                file
            }

            await attachmentService.uploadAttachment(data)
            return res.status(200).json({ message: 'attachment created' })
        } catch (error: unknown) {
            console.log(error)
            this.handleError(res, error)
        }
    }

    static async getAttachment(req: Request, res: Response) {
        try {

            const userId = Number((decode(req.cookies.refreshToken) as JwtPayload)?.id)
            const projectId = Number(req.params.projectId)
            const taskId = String(req.params.taskId)

            const result = await attachmentService.getAttachment(projectId, userId, taskId)
            res.status(200).json(result)

        } catch (error: unknown) {
            this.handleError(res, error)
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