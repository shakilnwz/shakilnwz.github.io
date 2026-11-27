import { z } from 'zod';

export const MILESTONE_KEYS = [
    'alpinejs',
    'vue',
    'laravel',
    'tailwind',
    'wordpress',
    'php',
    'js',
    'css',
    'html',
] as const;

export const MilestoneKeySchema = z.enum(MILESTONE_KEYS);
export type MilestoneKey = z.infer<typeof MilestoneKeySchema>;

export const MilestoneSchema = z.object({
    name: MilestoneKeySchema,
    date: z.string().min(1),
    title: z.string().min(1),
    summary: z.string().min(1),
});

export type Milestone = z.infer<typeof MilestoneSchema>;
