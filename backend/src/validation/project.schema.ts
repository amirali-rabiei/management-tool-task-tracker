import { z } from 'zod'


export const ProjectShema = z.object({
    name: z.string(),
    description: z.string().optional(),
    ownerId: z.number().int().positive()
})

export type ProjectInput = z.infer<typeof ProjectShema>
