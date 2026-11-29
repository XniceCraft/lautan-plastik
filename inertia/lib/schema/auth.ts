import { z } from 'zod/mini'

export const loginSchema = z.object({
  email: z.email(),
  password: z.string(),
  rememberMe: z.boolean(),
})

export type LoginSchema = z.infer<typeof loginSchema>
