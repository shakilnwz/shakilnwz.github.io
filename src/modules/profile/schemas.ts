import { z } from 'zod';
import { sanitizeExternalHref } from '@/shared/lib/urls';

export const FOCUS_TRACK_IDS = ['frontend', 'backend', 'wordpress'] as const;

export const FocusTrackIdSchema = z.enum(FOCUS_TRACK_IDS);
export type FocusTrackId = z.infer<typeof FocusTrackIdSchema>;

export const FocusTrackSchema = z.object({
    id: FocusTrackIdSchema,
    label: z.string().min(1),
    headline: z.string().min(1),
    highlights: z.array(z.string().min(1)).min(1),
    pulseOrigin: z.tuple([z.number(), z.number()]),
});

export type FocusTrack = z.infer<typeof FocusTrackSchema>;

export const PracticeTelemetryItemSchema = z.object({
    index: z.string().min(1),
    label: z.string().min(1),
    value: z.string().min(1),
    detail: z.string().min(1),
    liveClock: z.boolean().optional(),
});

export type PracticeTelemetryItem = z.infer<typeof PracticeTelemetryItemSchema>;

export const CapabilityItemSchema = z.object({
    index: z.string().min(1),
    title: z.string().min(1),
    summary: z.string().min(1),
    stack: z.array(z.string().min(1)).min(1),
    standard: z.string().min(1),
});

export type CapabilityItem = z.infer<typeof CapabilityItemSchema>;

export const CareerTrajectoryItemSchema = z.object({
    period: z.string().min(1),
    role: z.string().min(1),
    organization: z.string().min(1),
    location: z.string().min(1),
    summary: z.string().min(1),
});

export type CareerTrajectoryItem = z.infer<typeof CareerTrajectoryItemSchema>;

export const OperatingPrincipleSchema = z.object({
    index: z.string().min(1),
    title: z.string().min(1),
    detail: z.string().min(1),
});

export type OperatingPrinciple = z.infer<typeof OperatingPrincipleSchema>;

export const ResumeEducationSchema = z.object({
    class: z.string().min(1),
    major: z.string().min(1),
    institute: z.string().min(1),
    passYear: z.number().int(),
    result: z.string(),
});

export const ResumeLanguageSchema = z.object({
    name: z.string().min(1),
    fluency: z.string().min(1),
});

export const ResumeWorkSchema = z.object({
    jobtitle: z.string().min(1),
    company: z.string().min(1),
    location: z.string().min(1),
    startdate: z.string().min(1),
    enddate: z.string().min(1),
    achievements: z.array(z.string().min(1)),
});

export const ResumeContentSchema = z.object({
    skills: z.array(z.string().min(1)),
    interests: z.array(z.string().min(1)),
    education: z.array(ResumeEducationSchema),
    language: z.array(ResumeLanguageSchema),
    workExp: z.array(ResumeWorkSchema),
});

export type ResumeContent = z.infer<typeof ResumeContentSchema>;

const safeUrlString = z
    .url()
    .refine((value) => sanitizeExternalHref(value) !== null, {
        message: 'External link must use http or https',
    });

export const BiodataContentSchema = z.object({
    name: z.string().min(1),
    title: z.string().min(1),
    website: z.object({
        label: z.string().min(1),
        url: safeUrlString,
    }),
    bio: z.string().min(1),
    personalInfoLabels: z.array(z.string().min(1)),
    personalInfoRows: z.array(z.string().min(1)),
    family: z.object({
        fatherName: z.string().min(1),
        motherName: z.string().min(1),
    }),
    address: z.object({
        present: z.string().min(1),
        permanent: z.string().min(1),
    }),
    contact: z.object({
        email: z.email(),
        phone: z.string().min(1),
        whatsapp: z.string().min(1),
        whatsappUrl: safeUrlString,
        linkedin: z.string().min(1),
        linkedinUrl: safeUrlString,
        github: z.string().min(1),
        githubUrl: safeUrlString,
        discord: z.string().min(1),
        discordUrl: safeUrlString,
    }),
    education: z.array(
        z.object({
            class: z.string().min(1),
            major: z.string().min(1),
            institute: z.string().min(1),
            passYear: z.number().int(),
        })
    ),
    workHistory: z.array(
        z.object({
            jobtitle: z.string().min(1),
            company: z.string().min(1),
            location: z.string().min(1),
            startdate: z.string().min(1),
            enddate: z.string().min(1),
        })
    ),
});

export type BiodataContent = z.infer<typeof BiodataContentSchema>;
