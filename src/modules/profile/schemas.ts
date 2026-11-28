import { z } from 'zod';
import { sanitizeExternalHref } from '@/shared/lib/urls';

const safeUrlString = z
    .string()
    .url()
    .refine((value) => sanitizeExternalHref(value) !== null, {
        message: 'External link must use http or https',
    });

export const TelemetryCellSchema = z.object({
    index: z.string().min(1),
    label: z.string().min(1),
    value: z.string().min(1),
    detail: z.string().min(1),
    liveClock: z.boolean().optional(),
});

export type TelemetryCell = z.infer<typeof TelemetryCellSchema>;

export const CapabilityItemSchema = z.object({
    index: z.string().min(1),
    title: z.string().min(1),
    stack: z.string().min(1),
    standard: z.string().min(1),
});

export type CapabilityItem = z.infer<typeof CapabilityItemSchema>;

export const CareerTrajectoryRowSchema = z.object({
    period: z.string().min(1),
    role: z.string().min(1),
    organization: z.string().min(1),
    location: z.string().min(1),
    summary: z.string().min(1),
});

export type CareerTrajectoryRow = z.infer<typeof CareerTrajectoryRowSchema>;

export const OperatingPrincipleSchema = z.object({
    index: z.string().min(1),
    title: z.string().min(1),
    rationale: z.string().min(1),
});

export type OperatingPrinciple = z.infer<typeof OperatingPrincipleSchema>;

export const ProfileOverviewSchema = z.object({
    name: z.string().min(1),
    role: z.string().min(1),
    location: z.string().min(1),
    email: z.string().email(),
    website: z.object({
        label: z.string().min(1),
        url: safeUrlString,
    }),
    github: z.object({
        label: z.string().min(1),
        url: safeUrlString,
    }),
    linkedin: z.object({
        label: z.string().min(1),
        url: safeUrlString,
    }),
    heroKicker: z.string().min(1),
    heroHeadline: z.string().min(1),
    heroLead: z.string().min(1),
    responseExpectation: z.string().min(1),
    aboutLead: z.string().min(1),
    aboutNarrative: z.array(z.string().min(1)).min(1),
});

export type ProfileOverview = z.infer<typeof ProfileOverviewSchema>;

const ResumeEducationSchema = z.object({
    class: z.string().min(1),
    major: z.string().min(1),
    institute: z.string().min(1),
    passYear: z.number().int(),
    result: z.string(),
});

const ResumeLanguageSchema = z.object({
    name: z.string().min(1),
    fluency: z.string().min(1),
});

const ResumeWorkSchema = z.object({
    jobtitle: z.string().min(1),
    company: z.string().min(1),
    location: z.string().min(1),
    startdate: z.string().min(1),
    enddate: z.string().min(1),
    achievements: z.array(z.string().min(1)),
});

export const ResumeContentSchema = z.object({
    summary: z.string().min(1),
    skills: z.array(z.string().min(1)),
    interests: z.array(z.string().min(1)),
    education: z.array(ResumeEducationSchema),
    language: z.array(ResumeLanguageSchema),
    workExp: z.array(ResumeWorkSchema),
});

export type ResumeContent = z.infer<typeof ResumeContentSchema>;

export const BiodataContentSchema = z.object({
    name: z.string().min(1),
    title: z.string().min(1),
    website: z.object({
        label: z.string().min(1),
        url: safeUrlString,
    }),
    shortBio: z.string().min(1),
    longBio: z.string().min(1),
    personalInfo: z.array(
        z.object({
            label: z.string().min(1),
            value: z.string().min(1),
        })
    ),
    family: z.object({
        fatherName: z.string().min(1),
        motherName: z.string().min(1),
    }),
    address: z.object({
        present: z.string().min(1),
        permanent: z.string().min(1),
    }),
    contact: z.object({
        email: z.string().email(),
        phone: z.string().min(1),
        whatsapp: z.string().min(1),
        whatsappUrl: safeUrlString,
        linkedin: z.string().min(1),
        linkedinUrl: safeUrlString,
        github: z.string().min(1),
        githubUrl: safeUrlString,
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
