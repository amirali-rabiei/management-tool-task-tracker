import { Response, Request } from 'express';
import { ProjectMemberService } from '../services/ProjectMemberService';
import { UserService } from '../services/UserService';
import { AppError } from '../middlewares/errors';
import { ProjectMemberInput } from '../validation/projectMember.schema';

const projectMemberService = ProjectMemberService.getInstance()
export class ProjectMemberController {
    static async addMember(req: Request, res: Response) {
        try {
            const { userEmail, role } = req.body
            const projectId = Number(req.params.id)

            const data: Omit<ProjectMemberInput, 'userId'> = { role, userEmail, projectId }

            await projectMemberService.addMember(data)
            return res.status(200).json({ message: 'user add to project' })

        } catch (err: unknown) {
            if (err instanceof AppError) {
                return res.status(err.status).json({ error: err.message })
            }
            const error = err as Error

            return res.status(500).json({ error: error.message })
        }
    }

    static async changeMemberRole(req: Request, res: Response) {
        try {

            const projectId = Number(req.params.id)
            const memberId = Number(req.params.memberId)
            const role = req.body.role

            await projectMemberService.changeMemberRole(projectId, memberId, role)
            return res.status(200).json({ message: 'user role changed' })

        } catch (err: unknown) {
            if (err instanceof AppError) {
                return res.status(err.status).json({ error: err.message })
            }
            const error = err as Error

            return res.status(500).json({ error: error.message })
        }
    }

    static async removeMember(req: Request, res: Response) {
        try {

            const { userEmail } = req.body
            const projectId = Number(req.params.id)

            await projectMemberService.removeMember(userEmail, projectId)
            return res.status(200).json({ message: 'user removed in project' })

        } catch (err: unknown) {
            if (err instanceof AppError) {
                return res.status(err.status).json({ error: err.message })
            }
            const error = err as Error

            return res.status(500).json({ error: error.message })
        }
    }
}