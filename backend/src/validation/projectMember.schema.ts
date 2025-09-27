import { z } from "zod"

export const projectMemberSchema = z.object({
    role: z.enum(['member', 'admin']),
    userId: z.number().int().positive(),
    userEmail: z.string(),
    projectId: z.number().int().positive()
})

export type ProjectMemberInput = z.infer<typeof projectMemberSchema>