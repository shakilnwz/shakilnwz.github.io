import { z } from 'zod';
import { sanitizeExternalHref } from '@/shared/lib/urls';

const safeUrlString = z
    .string()
    .url()
    .refine((value) => sanitizeExternalHref(value) !== null, {
        message: 'External article URL must use http or https',
    });

const NoteSectionSchema = z.object({
    heading: z.string().min(1),
    paragraphs: z.array(z.string().min(1)).min(1),
    highlights: z.array(z.string().min(1)).optional(),
});

const LocalNoteSchema = z.object({
    id: z.string().min(1),
    kind: z.literal('note'),
    slug: z
        .string()
        .min(1)
        .regex(/^[a-z0-9-]+$/),
    title: z.string().min(1),
    date: z.string().min(1),
    topic: z.string().min(1),
    readTime: z.string().min(1),
    summary: z.string().min(1),
    sections: z.array(NoteSectionSchema).min(1),
});

export type LocalNote = z.infer<typeof LocalNoteSchema>;

const ExternalArticleSchema = z.object({
    id: z.string().min(1),
    kind: z.literal('external'),
    title: z.string().min(1),
    date: z.string().min(1),
    topic: z.string().min(1),
    readTime: z.string().min(1),
    summary: z.string().min(1),
    sourceLabel: z.string().min(1),
    link: safeUrlString,
});

export const WritingEntrySchema = z.discriminatedUnion('kind', [
    LocalNoteSchema,
    ExternalArticleSchema,
]);

export type WritingEntry = z.infer<typeof WritingEntrySchema>;
