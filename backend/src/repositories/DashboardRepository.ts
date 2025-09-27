import { prisma } from "../config/connection/db";

export class DashboardRepository {
    async getProjectSummary(userId: number) {
        console.log(userId)
        return await prisma.projectMember.findMany({
            where: {
                userId
            },
            select: {
                role: true,
                project: {
                    select: {
                        name: true,
                        description: true,
                        createdAt: true
                    }
                }
            }
        })
    }
}