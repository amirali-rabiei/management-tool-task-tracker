import jwt, { JwtPayload } from 'jsonwebtoken';
import { Request, Response } from 'express'
import { ProjectService } from '../services/ProjectService'
import { ProjectInput } from '../validation/project.schema'
import { AppError } from '../middlewares/errors'

const projectService = ProjectService.getInstance()

export class ProjectController {
    static async createProject(req: Request, res: Response) {
        try {
            const userId = (jwt.decode(req.cookies.refreshToken) as JwtPayload)?.id
            
            const { name, description, ownerId = userId }: ProjectInput = req.body
            const data = {
                name,
                description,
                ownerId
            }

            await projectService.createProject(data)
            return res.status(201).json({ message: "project created" })


        } catch (err: unknown) {
            const error = err as Error
            if (error instanceof AppError) {
                res.status(error.status).json({ error: error.message })
            }
        }

    }

    static async fetchProject(req: Request, res: Response) {
        try {

            const userId = Number((jwt.decode(req.cookies.refreshToken) as JwtPayload)?.id)

            const result = await projectService.fetchProject(userId)

            return res.status(200).json(result)


        } catch (err: unknown) {
            const error = err as Error
            if (error instanceof AppError) {
                res.status(error.status).json({ error: error.message })
            }
        }
    }

    static async fetchOnProject(req: Request, res: Response) {
        try {

            const id = Number(req.params.id)

            const result = await projectService.fetchOnProject(id)
            return res.status(200).json(result)



        } catch (err: unknown) {
            const error = err as Error
            if (error instanceof AppError) {
                res.status(error.status).json({ error: error.message })
            }
        }
    }

    static async updateProject(req: Request, res: Response) {
        try {

            const userId = (jwt.decode(req.cookies.refreshToken) as JwtPayload)?.id
            const { name, description, ownerId = userId }: ProjectInput = req.body

            const data = {
                name,
                description,
                ownerId
            }


            await projectService.updateProject(data, Number(req.params.id))

            return res.status(200).json({ message: 'project updated' })



        } catch (err: unknown) {
            const error = err as Error
            if (error instanceof AppError) {
                return res.status(error.status).json({ error: error.message })
            }
        }
    }

    static async deleteProject(req: Request, res: Response) {
        try {

            const ownerId = (jwt.decode(req.cookies.refreshToken) as JwtPayload)?.id

            await projectService.deleteProject(Number(req.params.id), ownerId)

            return res.status(200).json({ message: 'project deleted' })



        } catch (err: unknown) {
            const error = err as Error
            if (error instanceof AppError) {
                return res.status(error.status).json({ error: error.message })
            }
        }
    }
}