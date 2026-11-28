import { z } from 'zod';
import {
    type LocalNote,
    type WritingEntry,
    WritingEntrySchema,
} from './schemas';

const WRITING_ENTRIES: readonly WritingEntry[] = Object.freeze(
    z.array(WritingEntrySchema).parse([
        {
            id: 'dropping-r3f',
            kind: 'note',
            slug: 'dropping-react-three-fiber-for-vanilla-threejs',
            title: 'Dropping React Three Fiber for Vanilla Three.js (-101 KB gz)',
            date: 'Nov 2026',
            topic: 'WebGL & Bundles',
            readTime: '3 min read',
            summary:
                'Benchmarking reconciler overhead vs. a framework-agnostic TypeScript WebGL engine with explicit resource disposal.',
            sections: [
                {
                    heading: 'Why Reconciler Wrappers Cost More Than Expected',
                    paragraphs: [
                        'Declarative scene graphs feel ergonomic when prototyping a single spinning mesh, yet React Three Fiber ships its own custom React reconciler, scheduler hooks, and runtime bridge on top of Three.js. When building a portfolio whose entire 3D surface is one contained procedural shader instrument, that wrapper layer added roughly 101 KB gzipped to the client payload compared with direct Three.js instantiation.',
                        'Worse, tying render-loop state to React component lifecycles encourages accidental re-renders and hides GPU memory ownership. By moving the scene into a standalone TypeScript class (HarmonicEngine) mounted inside a thin client wrapper, React handles only accessibility controls, ResizeObserver, IntersectionObserver, and reduced-motion gating.',
                    ],
                },
                {
                    heading: 'Explicit Lifecycle and GPU Disposal',
                    paragraphs: [
                        'A small imperative engine gives deterministic control over frame pacing and cleanup. When the hero frame scrolls out of view or the browser tab moves to the background, requestAnimationFrame stops completely. On unmount, dispose() tears down PlaneGeometry, ShaderMaterial, WebGLRenderer, and DOM listeners in one predictable sequence.',
                    ],
                    highlights: [
                        'Core imports only: WebGLRenderer, Scene, PerspectiveCamera, PlaneGeometry, ShaderMaterial, and Mesh.',
                        'Zero external GLTF loaders or binary .glb network requests on first paint.',
                        'Identical container sizing backed by a deterministic static SVG when reduced motion is preferred.',
                    ],
                },
            ],
        },
        {
            id: 'typographic-precision',
            kind: 'note',
            slug: 'typographic-precision-without-monospace',
            title: 'Typographic Precision Without Monospace',
            date: 'Nov 2026',
            topic: 'Design Systems',
            readTime: '3 min read',
            summary:
                'Using tabular Space Grotesk and Open Sans across screen grids and A4 print stylesheets without loading a third font.',
            sections: [
                {
                    heading: 'Constraining the Font Budget to Two Families',
                    paragraphs: [
                        'Developer sites routinely load three or four font families: a display sans, a body sans, and a dedicated monospace face for timestamps, indices, and route badges. Each extra family adds font-file weight, fallback flash risk, and visual fragmentation between prose and technical labels.',
                        'In this system, Space Grotesk handles headings, navigation, technical metadata, and inline code chips, while Open Sans carries long-form paragraphs. Overriding --font-mono to reference Space Grotesk ensures no Tailwind utility can pull a stray system monospace font into the layout.',
                    ],
                },
                {
                    heading: 'Tabular Figures and Print Continuity',
                    paragraphs: [
                        'Enabling font-variant-numeric: tabular-nums lining-nums with uppercase tracking turns Space Grotesk into an architectural drafting stamp for counters, dates, and live Dhaka UTC+6 telemetry. Because the same two families drive both the alabaster screen grid and @media print A4 sheets, resume and bio documents require zero separate font downloads when printed to PDF.',
                    ],
                    highlights: [
                        'Strict network ceiling: two Google-hosted self-packaged font families via next/font/google.',
                        'Recessed #EAE6DD 1px-bordered chips differentiate inline code identifiers without a third typeface.',
                    ],
                },
            ],
        },
        {
            id: 'static-nextjs-cloudflare',
            kind: 'note',
            slug: 'static-nextjs-16-cloudflare-pages-functions',
            title: 'Static Next.js 16 + Cloudflare Pages Functions',
            date: 'Nov 2026',
            topic: 'Architecture',
            readTime: '3 min read',
            summary:
                'Keeping a personal engineering site zero-database with typed build-time Zod schemas and an isolated edge mail relay.',
            sections: [
                {
                    heading: 'Static Until Proven Dynamic',
                    paragraphs: [
                        'A personal engineering record changes when you ship new work or publish a note, not per incoming HTTP request. Configuring Next.js 16 with output: "export" and generateStaticParams() produces deterministic HTML files across every route, including local Field Notes detail pages, with zero runtime Node servers or database connection pools to maintain.',
                        'All structured content lives in TypeScript modules parsed through Zod v4 schemas at import and build time. Malformed URLs, missing required fields, or schema drift fail typechecking and tests before any artifact reaches production.',
                    ],
                },
                {
                    heading: 'Isolating the Only Write Path at the Edge',
                    paragraphs: [
                        'The sole dynamic action on the site is sending an inquiry email. Instead of introducing Next.js Server Actions or sacrificing static export, a single Cloudflare Pages Function handles POST /api/contact, validates the JSON payload and honeypot field, and forwards mail through Resend using server-only environment bindings.',
                    ],
                    highlights: [
                        'Zero Next.js API routes, cookies(), or headers() calls in src/app/.',
                        'Client form and Cloudflare Function validate identical topic enums, length bounds, and email syntax.',
                    ],
                },
            ],
        },
        {
            id: 'deno-vite-tailwind-v4',
            kind: 'external',
            title: 'Vite project with TailwindCSS v4 beta using Deno',
            date: 'Nov 2024',
            topic: 'Tooling',
            readTime: 'LinkedIn',
            summary:
                'Notes on bootstrapping a Vite frontend workflow with Tailwind CSS v4 beta under the Deno 2 JavaScript runtime.',
            sourceLabel: 'LinkedIn Pulse',
            link: 'https://www.linkedin.com/pulse/vite-project-tailwindcss-v4-beta-using-deno-shakil-nawaz-kaasf',
        },
    ])
);

export function getWritingEntries(): readonly WritingEntry[] {
    return WRITING_ENTRIES;
}

export function getFeaturedFieldNotes(): readonly WritingEntry[] {
    return WRITING_ENTRIES.slice(0, 3);
}

export function getLocalNotes(): readonly LocalNote[] {
    return WRITING_ENTRIES.filter(
        (entry): entry is LocalNote => entry.kind === 'note'
    );
}

export function getLocalNoteBySlug(slug: string): LocalNote | undefined {
    return getLocalNotes().find((note) => note.slug === slug);
}
