import { z } from 'zod';
import {
    type FieldNoteEntry,
    FieldNoteEntrySchema,
    type LocalFieldNote,
} from './schemas';

const FieldNotesListSchema = z.array(FieldNoteEntrySchema);

const FIELD_NOTES: readonly FieldNoteEntry[] = Object.freeze(
    FieldNotesListSchema.parse([
        {
            kind: 'note',
            slug: 'contained-webgl-sn-logo',
            date: '2026-11-29',
            title: 'Containment Over Global WebGL: Isolating sn-logo.glb and GLSL Contours',
            topicTag: 'WEBGL · THREE.JS',
            readTime: '3 min note',
            summary:
                'Why moving the 3D Emblem and GLSL contour plane out of the root layout and avoiding wrapper reconcilers saved ~101 KB gz and kept print routes zero-WebGL.',
            sections: [
                {
                    heading: 'Why Global Canvases Fight Typography',
                    paragraphs: [
                        'When a full-viewport WebGL canvas sits behind every route inside the Next.js root layout, two problems show up immediately. First, client navigation pulls Three.js, GLTFLoader, and surface sampling helpers onto routes that do not need real-time 3D at all, including resume and bio-data sheets built specifically for crisp A4 printing.',
                        'Second, animating a 3D logo out of a sticky header over live editorial copy creates unnecessary competition for attention. Moving the Emblem Field exclusively into a bounded hero specimen frame on the landing route keeps body prose legible on matte obsidian while preserving the extruded sn-logo.glb centerpiece.',
                    ],
                },
                {
                    heading: 'Vanilla Three.js vs. Declarative Wrappers',
                    paragraphs: [
                        'Earlier bundle benchmarks comparing @react-three/fiber against vanilla Three.js plus custom TypeScript lifecycle bindings showed a ~101 KB gzipped difference in client JavaScript (411 KB vs 512 KB across identical scene capabilities). Keeping the renderer inside a plain TypeScript class lets React mount a lightweight dynamic boundary only when reduced motion is inactive and a WebGL context succeeds.',
                        'Explicit lifecycle management is the trade-off. The engine wraps THREE.Timer, ResizeObserver, IntersectionObserver (pausing whenever the frame leaves the viewport), visibilitychange throttling, and deterministic scene traversal inside dispose() so every child BufferGeometry, Material, and WebGLRenderer releases cleanly on unmount.',
                    ],
                },
                {
                    heading: 'Reduced Motion and Static Parity',
                    paragraphs: [
                        'Before importing Three.js on the client, the hero wrapper checks prefers-reduced-motion and renders a deterministic inline SVG fallback sized to the exact specimen bay dimensions. That guarantees 0.00 CLS on initial paint and identical brand geometry in environments without WebGL.',
                    ],
                },
            ],
        },
        {
            kind: 'note',
            slug: 'typographic-precision-without-monospace',
            date: '2026-11-29',
            title: 'Typographic Precision Without Monospace',
            topicTag: 'TYPOGRAPHY · CSS',
            readTime: '3 min note',
            summary:
                'How pairing tabular Space Grotesk with Open Sans delivers crisp technical indices, inline code chips, and clean screen-to-print A4 pagination with only two font families.',
            sections: [
                {
                    heading:
                        'Replacing Three Font Downloads With Two Disciplined Families',
                    paragraphs: [
                        'Technical interfaces often default to importing three separate font families: a display sans, a body sans, and a dedicated monospace font strictly for dates, section numbers, and inline tags. Dropping the third font family removes redundant font payloads while forcing clearer typographic hierarchy.',
                        'Loading strictly Space Grotesk and Open Sans via next/font/google and aliasing the Tailwind v4 mono token directly to Space Grotesk ensures no utility class can silently pull in an unstyled system monospace fallback.',
                    ],
                },
                {
                    heading: 'Tabular Numerals and Ink-Trap Terminals',
                    paragraphs: [
                        'Space Grotesk pairs geometric proportions with crisp ink-trap terminals that naturally evoke technical drafting stamps when set with font-variant-numeric tabular-nums lining-nums, uppercase casing, and wide tracking (0.09em) at 12px. Column indices, live UTC+6 timestamps, and project years stay aligned without horizontal jitter.',
                        'Inline route and token chips use Space Grotesk at weight 500 over a recessed #0A0A0D obsidian fill framed by a 1px structural border, keeping technical artifacts clearly separated from Open Sans body prose.',
                    ],
                },
                {
                    heading:
                        'Continuity Between Obsidian Screen and Light A4 Print',
                    paragraphs: [
                        'The same two font families scale from clamp() screen headings down to point-measured @media print rules on Resume and Bio sheets. Switching CSS custom properties from matte #000000 canvas to crisp #FFFFFF paper and #0E2F73 cobalt headings lets printed PDFs preserve exact hierarchy and page-break hygiene without loading extra typefaces.',
                    ],
                },
            ],
        },
        {
            kind: 'note',
            slug: 'static-nextjs-cloudflare-pages-functions',
            date: '2026-11-29',
            title: 'Static Next.js 16 and Cloudflare Pages Functions',
            topicTag: 'ARCHITECTURE · EDGE',
            readTime: '3 min note',
            summary:
                'Keeping a personal engineering site completely database-free with Next.js static export, build-time Zod v4 validation, and a single Cloudflare Function for Resend dispatch.',
            sections: [
                {
                    heading: 'Static Until Proven Dynamic',
                    paragraphs: [
                        'A personal engineering record changes when the author ships new work or writes a note, not per visitor request. Enabling output export in Next.js 16 produces deterministic HTML, CSS, and hashed JavaScript chunks that deploy straight to Cloudflare Pages edge caching with zero cold starts and zero relational database maintenance.',
                        'All structured records for identity, career trajectory, showcase dossiers, and field notes live as typed TypeScript modules validated through Zod v4 schemas at build time. Malformed entries or unsafe URL schemes fail compilation and tests before any bundle leaves CI.',
                    ],
                },
                {
                    heading: 'Single Edge Boundary for Contact Dispatch',
                    paragraphs: [
                        'Contact submission is the only write operation across the entire application. Instead of introducing full-stack SSR adapters or server actions, client validation posts JSON directly to a single Cloudflare Pages Function backed by Resend.',
                        'Both client and edge handler enforce identical length, email, and topic rules, reject non-POST methods with HTTP 405, drop honeypot-triggered automated posts without burning provider quota, and keep API credentials isolated strictly inside Cloudflare runtime environment variables.',
                    ],
                },
            ],
        },
        {
            kind: 'external',
            slug: 'deno-vite-tailwind-v4',
            date: '2024-11-29',
            title: 'Vite project with TailwindCSS v4 beta using Deno',
            topicTag: 'TOOLING · LINKEDIN',
            source: 'LinkedIn',
            readTime: 'External',
            summary:
                'Notes on setting up a Vite project with Tailwind CSS v4 using Deno 2 as the JavaScript runtime.',
            href: 'https://www.linkedin.com/pulse/vite-project-tailwindcss-v4-beta-using-deno-shakil-nawaz-kaasf',
        },
    ])
);

const LOCAL_FIELD_NOTES: readonly LocalFieldNote[] = Object.freeze(
    FIELD_NOTES.filter(
        (entry): entry is LocalFieldNote => entry.kind === 'note'
    )
);

export function getFieldNotes(): readonly FieldNoteEntry[] {
    return FIELD_NOTES;
}

export function getLocalFieldNotes(): readonly LocalFieldNote[] {
    return LOCAL_FIELD_NOTES;
}

export function getLocalFieldNoteBySlug(
    slug: string
): LocalFieldNote | undefined {
    return LOCAL_FIELD_NOTES.find((note) => note.slug === slug);
}

export function getFeaturedFieldNotes(limit = 3): readonly FieldNoteEntry[] {
    return FIELD_NOTES.slice(0, limit);
}
