import { z } from 'zod';

export const regFormSchema = z
  .object({
    email: z.string().min(1).email(),
    password: z.string().min(4),
    confirmPassword: z.string().min(4),
  })
  .refine(
    (schema) => schema.password === schema.confirmPassword,
    'Пароль не совпадает',
  );

export type RegForm = z.infer<typeof regFormSchema>;
