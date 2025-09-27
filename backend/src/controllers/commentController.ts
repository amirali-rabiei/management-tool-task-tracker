import jwt, { JwtPayload } from 'jsonwebtoken';
import { Request, Response } from 'express';
import { AppError } from '../middlewares/errors';
import { CommentService } from '../services/CommentService';

const commentService = CommentService.getInstance()
export class CommentController {

    static async addComment(req: Request, res: Response) {
        try {
            const userId = (jwt.decode(req.cookies.refreshToken) as JwtPayload)?.id
            const taskId = req.params.id
            const { content } = req.body

            const data = {
                content,
                userId,
                taskId
            }

            await commentService.addComment(data)
            return res.status(201).json({ message: 'Comment added' })

        } catch (error) {
            this.errorHandler(res, error)
        }
    }

    static async fetchComment(req: Request, res: Response) {
        try {
            const taskId = req.params.id

            const result = await commentService.fetchComment(taskId)
            return res.status(200).json(result)

        } catch (error) {
            this.errorHandler(res, error)
        }
    }

    private static errorHandler(res: Response, err: unknown) {
        const error = err as Error
        if (error instanceof AppError) {
            res.status(error.status).json({ error: error.message })
        } else {
            res.status(500).json({ error: 'Interval Server Error' })
        }
    }
}