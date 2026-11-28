import { z } from 'zod';
import { sanitizeExternalHref } from '@/shared/lib/urls';

export const PROJECT_DISCIPLINES = [
    'All',
    'Frontend & UI',
    'WordPress & CMS',
    'Refactor & Perf',
] as const;

const ProjectDisciplineSchema = z.enum(PROJECT_DISCIPLINES);
export type ProjectDiscipline = z.infer<typeof ProjectDisciplineSchema>;

const safeUrlString = z
    .string()
    .url()
    .refine((value) => sanitizeExternalHref(value) !== null, {
        message: 'External project URL must use http or https',
    });

const FlagshipDossierSchema = z.object({
    id: z.string().min(1),
    tier: z.literal('flagship'),
    index: z.string().min(1),
    title: z.string().min(1),
    period: z.string().min(1),
    role: z.string().min(1),
    discipline: ProjectDisciplineSchema.exclude(['All']),
    stack: z.array(z.string().min(1)).min(1),
    link: safeUrlString.optional(),
    linkLabel: z.string().min(1).optional(),
    repoLink: safeUrlString.optional(),
    context: z.string().min(1),
    architectureDecision: z.string().min(1),
    outcome: z.string().min(1),
    technicalSpec: z.object({
        rationale: z.string().min(1),
        tradeoffs: z.string().min(1),
        implementationDetails: z.array(z.string().min(1)).min(1),
    }),
});

export type FlagshipDossier = z.infer<typeof FlagshipDossierSchema>;

const ArchiveProjectSchema = z.object({
    id: z.string().min(1),
    tier: z.literal('archive'),
    year: z.string().min(1),
    title: z.string().min(1),
    takeaway: z.string().min(1),
    discipline: ProjectDisciplineSchema.exclude(['All']),
    stack: z.array(z.string().min(1)).min(1),
    link: safeUrlString,
});

export type ArchiveProject = z.infer<typeof ArchiveProjectSchema>;

export const ShowcaseEntrySchema = z.discriminatedUnion('tier', [
    FlagshipDossierSchema,
    ArchiveProjectSchema,
]);

export type ShowcaseEntry = z.infer<typeof ShowcaseEntrySchema>;
