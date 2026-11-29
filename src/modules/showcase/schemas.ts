import { z } from 'zod';
import { sanitizeExternalHref } from '@/shared/lib/urls';

export const ARCHIVE_DISCIPLINES = [
    'All',
    'Frontend & UI',
    'WordPress & CMS',
    'Refactor & Perf',
] as const;

export const PROJECT_DISCIPLINES = [
    'Frontend & UI',
    'WordPress & CMS',
    'Refactor & Perf',
] as const;

export const ArchiveDisciplineSchema = z.enum(ARCHIVE_DISCIPLINES);
export type ArchiveDiscipline = z.infer<typeof ArchiveDisciplineSchema>;

export const ProjectDisciplineSchema = z.enum(PROJECT_DISCIPLINES);
export type ProjectDiscipline = z.infer<typeof ProjectDisciplineSchema>;

export const TechnicalSpecSchema = z.object({
    stackRationale: z.string().min(1),
    tradeoffs: z.string().min(1),
    implementationHighlights: z.array(z.string().min(1)).min(1),
});

export type TechnicalSpec = z.infer<typeof TechnicalSpecSchema>;

const safeProjectUrl = z
    .url()
    .refine((value) => sanitizeExternalHref(value) !== null, {
        message: 'External project URL must use http or https',
    });

export const FlagshipDossierSchema = z.object({
    tier: z.literal('flagship'),
    slug: z.string().min(1),
    title: z.string().min(1),
    period: z.string().min(1),
    year: z.string().min(1),
    discipline: ProjectDisciplineSchema,
    summary: z.string().min(1),
    context: z.string().min(1),
    architectureDecision: z.string().min(1),
    outcome: z.string().min(1),
    technicalSpec: TechnicalSpecSchema,
    tags: z.array(z.string().min(1)).min(1),
    link: safeProjectUrl,
});

export type FlagshipDossier = z.infer<typeof FlagshipDossierSchema>;

export const ArchiveProjectSchema = z.object({
    tier: z.literal('archive'),
    slug: z.string().min(1),
    title: z.string().min(1),
    period: z.string().min(1),
    year: z.string().min(1),
    discipline: ProjectDisciplineSchema,
    takeaway: z.string().min(1),
    summary: z.string().min(1),
    tags: z.array(z.string().min(1)).min(1),
    link: safeProjectUrl,
});

export type ArchiveProject = z.infer<typeof ArchiveProjectSchema>;

export const WorkEntrySchema = z.discriminatedUnion('tier', [
    FlagshipDossierSchema,
    ArchiveProjectSchema,
]);

export type WorkEntry = z.infer<typeof WorkEntrySchema>;
