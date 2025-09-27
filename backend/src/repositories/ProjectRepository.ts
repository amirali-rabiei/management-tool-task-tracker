import { ProjectInput, ProjectShema } from './../validation/project.schema';
import { prisma } from "../config/connection/db";

export class ProjectRepository {
    async createProject(data: ProjectInput) {
        const project = await prisma.project.create({ data })
        await prisma.projectMember.create({
            data: {
                projectId: project.id,
                userId: data.ownerId,
                role: "owner"
            }
        })
        return project
    }

    async fetchProject(userId: number) {
        return prisma.projectMember.findMany({
            where: {
                userId
            },
            select: {
                project: {
                    select: {
                        id: true,
                        name: true,
                        description: true
                    }
                }
            }
        })
    }

    async fetchOnProject(id: number) {
        return prisma.project.findFirst({
            where: {
                id
            },
            select: {
                name: true,
                description: true,
                members: {
                    select: {
                        user: {
                            select: {
                                id: true,
                                name: true,
                                email: true
                            }
                        },
                        role: true,
                        projectId: true
                    }
                }
            }
        })
    }

    async updateProject(data: ProjectInput, id: number) {
        return prisma.project.updateMany({
            where: {
                id: id,
                ownerId: data.ownerId
            },
            data: data
        })
    }

    async deleteProject(id: number, ownerId: number) {
        return prisma.project.delete({
            where: {
                id,
                ownerId
            },
            select: {
                members: true
            }
        })

    }

    async findProject(id: number) {
        return prisma.project.findFirst({
            where: {
                id
            }
        })
    }

    async userExistsInProject(projectId: number, userId: number) {
        return await prisma.project.findFirst({
            where: {
                id: projectId
            },

            select: {
                members: {
                    where: {
                        userId
                    }
                }
            }
        })
    }
}