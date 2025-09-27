import { z } from 'zod'

export const TaskSchema = z.object({
    title: z.string(),
    description: z.string(),
    status: z.enum(['pending', 'inProgress', 'done']),
    priority: z.enum(['low', 'medium', 'high']),
    dueDate: z.coerce.date(),
    userId: z.number().int().positive(),
    projectId: z.number().int().positive()

})

// this create a interface
export type TaskInput = z.infer<typeof TaskSchema>