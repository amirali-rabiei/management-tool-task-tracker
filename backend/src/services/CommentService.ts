import { CommentRepository } from './../repositories/CommentRepository';
import { TaskRepository } from './../repositories/TaskRepository';
export class CommentService {
    private static instance: CommentService
    private taskRepository = new TaskRepository()
    private commentRepository = new CommentRepository()



    static getInstance() {
        if (!this.instance) {
            this.instance = new CommentService()
        }
        return this.instance
    }

    async addComment(data: any) {
        // const findTask = await this.taskRepository.getTasksById(data.taskId)
        // console.log(findTask)

        return this.commentRepository.addComment(data)
    }

    async fetchComment(taskId: string) {
        return this.commentRepository.fetchComments(taskId)
    }
}