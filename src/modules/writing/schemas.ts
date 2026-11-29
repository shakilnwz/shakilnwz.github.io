import { z } from 'zod';
import { sanitizeExternalHref } from '@/shared/lib/urls';

const safeExternalArticleUrl = z
    .url()
    .refine((value) => sanitizeExternalHref(value) !== null, {
        message: 'External article URL must use http or https',
    });

export const FieldNoteSectionSchema = z.object({
    heading: z.string().min(1),
    paragraphs: z.array(z.string().min(1)).min(1),
});

export type FieldNoteSection = z.infer<typeof FieldNoteSectionSchema>;

export const LocalFieldNoteSchema = z.object({
    kind: z.literal('note'),
    slug: z.string().min(1),
    date: z.string().min(1),
    title: z.string().min(1),
    topicTag: z.string().min(1),
    readTime: z.string().min(1),
    summary: z.string().min(1),
    sections: z.array(FieldNoteSectionSchema).min(1),
});

export type LocalFieldNote = z.infer<typeof LocalFieldNoteSchema>;

export const ExternalFieldNoteSchema = z.object({
    kind: z.literal('external'),
    slug: z.string().min(1),
    date: z.string().min(1),
    title: z.string().min(1),
    topicTag: z.string().min(1),
    source: z.string().min(1),
    readTime: z.string().min(1),
    summary: z.string().min(1),
    href: safeExternalArticleUrl,
});

export type ExternalFieldNote = z.infer<typeof ExternalFieldNoteSchema>;

export const FieldNoteEntrySchema = z.discriminatedUnion('kind', [
    LocalFieldNoteSchema,
    ExternalFieldNoteSchema,
]);

export type FieldNoteEntry = z.infer<typeof FieldNoteEntrySchema>;
