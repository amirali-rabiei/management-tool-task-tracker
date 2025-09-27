import { supabase } from "../config/supabaseClient"
import { AppError } from "../middlewares/errors"
import { AttachmentRepository } from "../repositories/AttachmentRepository"
import { ProjectMemberRepository } from "../repositories/ProjectMemberRepository"



export class AttachmentService {
    private static instance: AttachmentService
    private attachmentRepository = new AttachmentRepository()
    private projectMemberRepository = new ProjectMemberRepository()


    static getInstance() {
        if (!this.instance) {
            this.instance = new AttachmentService()
        }
        return this.instance
    }

    async uploadAttachment(uploadData: any) {

        uploadData.file.originalname = uploadData.fileName

        if (!uploadData.file) { throw new AppError(400, 'No file provided') }

        const { data, error } = await supabase.storage.from('images').upload(uploadData.file.originalname, uploadData.file.buffer, {
            contentType: uploadData.file.mimetype
        })

        if (error) { throw new Error(error.message) }

        const url = await supabase.storage.from('images').createSignedUrl(data.path, 365 * 24 * 60)
        uploadData = {
            uploadedBy: 1,
            taskId: uploadData.taskId,
            url: url.data?.signedUrl
        }

        return await this.attachmentRepository.uploadAttachment(uploadData)

    }

    async getAttachment(projectId: number, userId: number, taskId: string) {
        const result = await this.projectMemberRepository.findProjectMember(projectId, userId)
        if (!result?.members.length) {
            console.log('no')
            return new AppError(404, 'you are not a memeber of this project')
        }
        return await this.attachmentRepository.getAttachments(taskId)
    }
}