import { z } from 'zod';
import rawBiodata from '@/assets/biodataContent.json';
import rawResume from '@/assets/resumeContent.json';
import {
    type BiodataContent,
    BiodataContentSchema,
    type FocusTrack,
    FocusTrackSchema,
    type ResumeContent,
    ResumeContentSchema,
} from './schemas';

const FocusTracksSchema = z.array(FocusTrackSchema);

const FOCUS_TRACKS: readonly FocusTrack[] = Object.freeze(
    FocusTracksSchema.parse([
        {
            id: 'frontend',
            label: 'Frontend',
            headline: 'Responsive interfaces and interactive motion systems',
            highlights: [
                'TypeScript-first React and Next.js application architecture',
                'Accessible component primitives and keyboard navigation',
                'Smooth compositor animations and real-time 3D scenes',
            ],
            pulseOrigin: [0.35, 0.12],
        },
        {
            id: 'backend',
            label: 'Backend',
            headline: 'Typed API endpoints and structured server logic',
            highlights: [
                'Laravel and modern PHP systems with clean validation',
                'Edge mail relays and environment-enforced contracts',
                'Predictable REST endpoints and schema-backed data flow',
            ],
            pulseOrigin: [-0.28, -0.18],
        },
        {
            id: 'wordpress',
            label: 'WordPress',
            headline: 'Fast custom themes, builders, and WooCommerce builds',
            highlights: [
                'Bespoke Breakdance and Elementor layouts engineered for speed',
                'Lean custom PHP/JS extensions replacing heavy plugin stacks',
                'Production hardening and responsive cross-device QA',
            ],
            pulseOrigin: [0.1, -0.35],
        },
    ])
);

const parsedResume: ResumeContent = Object.freeze(
    ResumeContentSchema.parse(rawResume)
);
const parsedBiodata: BiodataContent = Object.freeze(
    BiodataContentSchema.parse(rawBiodata)
);

export function getFocusTracks(): readonly FocusTrack[] {
    return FOCUS_TRACKS;
}

export function getResumeContent(): ResumeContent {
    return parsedResume;
}

export function getBiodataContent(): BiodataContent {
    return parsedBiodata;
}

export function splitHtmlLineBreaks(raw: string): string[] {
    return raw
        .split(/<br\s*\/?>/i)
        .map((segment) => segment.trim())
        .filter(Boolean);
}
