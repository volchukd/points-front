import { z } from 'zod';

export const authFormSchema = z.object({
  email: z.string().min(1).email(),
  password: z.string().min(4),
});

export type AuthForm = z.infer<typeof authFormSchema>;
