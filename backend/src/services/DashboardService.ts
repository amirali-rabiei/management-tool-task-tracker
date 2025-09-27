import { DashboardRepository } from "../repositories/DashboardRepository"

export class DashboardService {
    private static instance: DashboardService
    private dashboardRepository = new DashboardRepository()

    static getInstance() {
        if (!this.instance) {
            this.instance = new DashboardService
        }
        return this.instance
    }

    async getProjectSummary(userId: number) {
        return await this.dashboardRepository.getProjectSummary(userId)
    }

    async getTaskSummary() { }
}