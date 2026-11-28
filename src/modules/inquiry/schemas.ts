import { z } from 'zod';

export const ContactFormSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, 'Please enter at least 2 characters for your name.')
        .max(120, 'Name must be 120 characters or fewer.'),
    email: z.string().trim().email('Please provide a valid email address.'),
    message: z
        .string()
        .trim()
        .min(10, 'Message must be at least 10 characters long.')
        .max(2000, 'Message must be 2000 characters or fewer.'),
});

export type ContactFormValues = Readonly<z.infer<typeof ContactFormSchema>>;

export const ContactResponseSchema = z.union([
    z.object({
        success: z.literal(true),
        message: z.string(),
    }),
    z.object({
        error: z.string(),
    }),
]);

export type ContactResponse = z.infer<typeof ContactResponseSchema>;
