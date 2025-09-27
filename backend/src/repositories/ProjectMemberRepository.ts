import { prisma } from "../config/connection/db";
import { ProjectMemberInput } from "../validation/projectMember.schema";

export class ProjectMemberRepository {
    async addMember(data: ProjectMemberInput) {
        return prisma.projectMember.create({ data })
    }

    async removeMember(id: number | undefined) {
        return prisma.projectMember.delete({
            where: { id }
        })

    }

    async updateMember(id: number, userId: number, role: 'member' | 'admin') {
        return await prisma.projectMember.update({
            where: {
                id,
                userId
            },
            data: {
                role
            }
        })
    }

    async userInProjectMember(userId: number, projectId: number) {
        return await prisma.projectMember.findFirst({
            where: {
                projectId,
                userId
            },
            })
    }

    async findProjectMember(id: number, userId: number) {
        return prisma.project.findFirst({
            where: {
                id
            },
            select: {
                members: {
                    where: {
                        userId
                    },
                    select: {
                        id: true
                    }
                }
            }
        })
    }
}