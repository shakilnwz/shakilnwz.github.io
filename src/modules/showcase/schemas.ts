import { z } from 'zod';
import { sanitizeExternalHref } from '@/shared/lib/urls';

export const PROJECT_CATEGORIES = [
    'All',
    'WordPress',
    'Frontend & JS',
    'HTML & CSS',
] as const;

export const ProjectCategorySchema = z.enum(PROJECT_CATEGORIES);
export type ProjectCategory = z.infer<typeof ProjectCategorySchema>;

export const ProjectThumbnailSchema = z.enum([
    'atroly',
    'besomoy',
    'imaginesignage',
    'eliteabu',
    'educavo',
    'lifkoach',
    'fccrwd',
]);

export type ProjectThumbnail = z.infer<typeof ProjectThumbnailSchema>;

export const ProjectSchema = z.object({
    title: z.string().min(1),
    link: z
        .string()
        .url()
        .refine((value) => sanitizeExternalHref(value) !== null, {
            message: 'External project URL must use http or https',
        }),
    startDate: z.string().min(1),
    endDate: z.string().min(1),
    summary: z.string().min(1),
    tags: z.array(z.string().min(1)).min(1),
    thumbnail: ProjectThumbnailSchema,
});

export type Project = z.infer<typeof ProjectSchema>;
