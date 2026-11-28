import { z } from 'zod';
import { sanitizeExternalHref } from '@/shared/lib/urls';

export const ArticleSchema = z.object({
    title: z.string().min(1),
    link: z
        .string()
        .url()
        .refine((value) => sanitizeExternalHref(value) !== null, {
            message: 'External article URL must use http or https',
        }),
    postdate: z.string().min(1),
    summary: z.string().min(1),
    thumbnail: z.enum(['denovite']),
});

export type Article = z.infer<typeof ArticleSchema>;
