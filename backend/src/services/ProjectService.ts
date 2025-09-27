import { ProjectInput, ProjectShema } from './../validation/project.schema';
import { ProjectRepository } from "../repositories/ProjectRepository"
import { AppError } from '../middlewares/errors';

export class ProjectService {
    private static instance: ProjectService
    private projectRepo = new ProjectRepository()

    static getInstance() {
        if (!this.instance) {
            this.instance = new ProjectService()
        }
        return this.instance
    }

    async createProject(data: ProjectInput) {

        const parsed = ProjectShema.safeParse(data)
        if (!parsed.success) {
            console.log(parsed)
            throw new AppError(422, parsed.error.message)
        }
        this.projectRepo.createProject(data)
    }

    async fetchProject(userId: number) {
        return await this.projectRepo.fetchProject(userId)
    }

    async fetchOnProject(id: number) {
        const project = await this.projectRepo.fetchOnProject(id)
        if (!project) {
            throw new AppError(404, 'project not provied')
        }
        return project
    }

    async updateProject(data: ProjectInput, id: number) {

        const parsed = ProjectShema.safeParse(data)
        if (!parsed.success) {
            throw new AppError(422, parsed.error.message)
        }

        return this.projectRepo.updateProject(data, id)
    }

    async deleteProject(id: number, ownerId: number) {
        const project = await this.projectRepo.findProject(id)
        if (!project) {
            throw new AppError(404, 'project not found')
        }

        await this.projectRepo.deleteProject(id, ownerId)
    }
}