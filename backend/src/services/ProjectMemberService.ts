import { AppError } from '../middlewares/errors';
import { ProjectRepository } from '../repositories/ProjectRepository';
import { ProjectMemberRepository } from './../repositories/ProjectMemberRepository';
import { UserService } from './UserService';

export class ProjectMemberService {
    private static instance: ProjectMemberService
    private userService = UserService.getInstance()
    private projectRepo = new ProjectRepository()
    private projectMemberRepo = new ProjectMemberRepository()

    static getInstance() {
        if (!this.instance) {
            this.instance = new ProjectMemberService
        }
        return this.instance
    }


    async addMember(data: any) {

        const getUserId = await this.userService.findUserByEmail(data?.userEmail)

        if (!getUserId) { throw new AppError(404, 'user not found') }

        const userId = getUserId?.id

        const userExists = await this.projectRepo.userExistsInProject(data?.projectId, userId)
        if (userExists?.members.length) { throw new AppError(404, 'user already exits') }
        data = { role: data?.role, userId, projectId: data?.projectId }

        return await this.projectMemberRepo.addMember(data)
    }

    async changeMemberRole(projectId: number, memberId: number, role: 'member' | 'admin') {
        const getProjectMemberId = await this.projectMemberRepo.findProjectMember(projectId, memberId)
        if (!getProjectMemberId?.members.length) { throw new AppError(404, 'projectMember not found') }
        return await this.projectMemberRepo.updateMember(getProjectMemberId.members[0]?.id, memberId, role)
    }

    async removeMember(userEmail: string, projectId: number) {


        const getUserId = await this.userService.findUserByEmail(userEmail)

        if (!getUserId) { throw new AppError(404, 'user not found') }

        const getProjectMemberId = await this.projectMemberRepo.findProjectMember(projectId, getUserId?.id)

        if (!getProjectMemberId?.members.length) { throw new AppError(404, 'projectMember not found') }

        return await this.projectMemberRepo.removeMember(getProjectMemberId?.members[0]?.id)
    }

}