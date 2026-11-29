import { z } from 'zod';
import {
    type ArchiveProject,
    type FlagshipDossier,
    type WorkEntry,
    WorkEntrySchema,
} from './schemas';

const WorkEntriesListSchema = z.array(WorkEntrySchema);

const WORK_ENTRIES: readonly WorkEntry[] = Object.freeze(
    WorkEntriesListSchema.parse([
        {
            tier: 'flagship',
            slug: 'atroly-theme-refactor',
            title: 'Atroly Legal Template Architecture Refactor',
            period: 'Jul - Aug 2025',
            year: '2025',
            discipline: 'Refactor & Perf',
            summary:
                'Restructured a commercial ThemeForest HTML template with modular SCSS partials, stabilized carousel and navbar behavior, and 41% smaller CSS.',
            context:
                'Commercial ThemeForest template for CreativeHunk suffered from selector specificity collisions, brittle navbar dropdown triggers on narrow viewports, and bloated compiled stylesheets.',
            architectureDecision:
                'Reorganized SCSS layers around deterministic layout primitives, replaced ad-hoc DOM event handlers with bounded vanilla JavaScript state transitions, and pruned redundant Bootstrap overrides.',
            outcome:
                'Reduced compiled CSS weight by 41%, resolved slider/navbar layout shifts across mobile breakpoints, and delivered clean ThemeForest preview approval.',
            technicalSpec: {
                stackRationale:
                    'Kept vanilla HTML, SCSS, Bootstrap grid primitives, and lightweight ES modules to preserve zero-build ThemeForest buyer compatibility.',
                tradeoffs:
                    'Retained Bootstrap utility compatibility rather than migrating to Tailwind CSS so downstream buyers could customize themes without Node tooling.',
                implementationHighlights: [
                    'Consolidated duplicate media queries and component overrides into scoped SCSS layers (-41% CSS payload).',
                    'Fixed responsive navbar focus trapping and mobile drawer height calculations.',
                    'Eliminated slider initialization flicker during initial viewport layout.',
                ],
            },
            tags: ['ThemeForest', 'HTML', 'SCSS', 'Bootstrap', 'JS'],
            link: 'https://preview.themeforest.net/item/atroly-attorney-lawyer-html-template/full_screen_preview/58756970',
        },
        {
            tier: 'flagship',
            slug: 'shakilnwz-static-webgl-system',
            title: 'Static Next.js 16 & Contained 3D Emblem System',
            period: 'Nov 2026',
            year: '2026',
            discipline: 'Frontend & UI',
            summary:
                'Static-exported React 19 and Next.js 16 site pairing Level 1 bounded modules, vanilla Three.js GLSL contours, and Cloudflare Pages Functions.',
            context:
                'Needed zero-database hosting on Cloudflare Pages, crisp A4 print output, strict ESLint module boundaries, and interactive 3D brand craft without shipping heavy wrapper runtimes across non-3D routes.',
            architectureDecision:
                'Adopted Next.js output export with Zod v4 validated datasets, ESLint boundaries/dependencies barrel enforcement, and a lazy dynamic vanilla Three.js + GLTFLoader engine isolated strictly to the homepage hero.',
            outcome:
                'Measured ~101 KB gz client JS savings vs React Three Fiber, kept print routes free of WebGL bundles, and wired Zod-validated inquiry dispatch through Cloudflare Functions.',
            technicalSpec: {
                stackRationale:
                    'Vanilla Three.js plus GLTFLoader and custom GLSL shaders avoided reconciler overhead while rendering the extruded SVG-derived sn-logo.glb mark.',
                tradeoffs:
                    'Writing explicit resize, IntersectionObserver pause, and GPU resource disposal hooks took more boilerplate than declarative wrappers in exchange for predictable lifecycle cleanup.',
                implementationHighlights: [
                    'Generated beveled sn-logo.glb directly from canonical 45x40 SVG paths via Node GLTFExporter script.',
                    'Paired fwidth anti-aliased GLSL standing-wave contours with reduced-motion inline SVG parity.',
                    'Separated print-native A4 Resume and Bio-Data views from WebGL and animation chunks.',
                ],
            },
            tags: ['Next.js 16', 'TypeScript', 'Three.js', 'Tailwind CSS v4'],
            link: 'https://shakilnwz.pages.dev',
        },
        {
            tier: 'flagship',
            slug: 'imaginesignage-saas-showcase',
            title: 'ImagineSignage SaaS Product Showcase',
            period: 'Mar - Apr 2025',
            year: '2025',
            discipline: 'WordPress & CMS',
            summary:
                'Engineered a responsive SaaS marketing and product documentation showcase on WordPress using Elementor Pro and custom PHP extensions.',
            context:
                'Digital signage SaaS platform required a fast, editor-friendly marketing front end capable of presenting hardware/software features cleanly without sluggish plugin stacks.',
            architectureDecision:
                'Built reusable section templates in Elementor Pro backed by targeted PHP hooks and lean CSS overrides rather than stacking third-party addon suites.',
            outcome:
                'Delivered responsive product hierarchy, predictable client editorial handoff, and consistent cross-device typography.',
            technicalSpec: {
                stackRationale:
                    'WordPress plus Elementor Pro and focused PHP extensions matched the client marketing team workflow while avoiding heavy animation packs.',
                tradeoffs:
                    'Accepted Elementor container markup in exchange for rapid non-technical content updates across product release cycles.',
                implementationHighlights: [
                    'Structured custom PHP template hooks for repeatable feature comparison blocks.',
                    'Scoped responsive spacing and asset loading across desktop and mobile breakpoints.',
                    'Hardened production forms and permalink structure prior to client launch.',
                ],
            },
            tags: ['WordPress', 'Elementor Pro', 'PHP'],
            link: 'https://imaginesignage.com',
        },
        {
            tier: 'archive',
            slug: 'besomoy-portfolio-blog',
            title: 'Besomoy UI/UX Portfolio & Blog',
            period: 'May - Jun 2025',
            year: '2025',
            discipline: 'WordPress & CMS',
            takeaway:
                'Custom Breakdance Builder portfolio and blog architecture with lean PHP hooks.',
            summary:
                'Built a responsive WordPress portfolio and blog using Breakdance Builder with clean interactive transitions.',
            tags: ['WordPress', 'Breakdance', 'PHP'],
            link: 'https://besomoy.com',
        },
        {
            tier: 'archive',
            slug: 'educavo-education-portal',
            title: 'Educavo Academic Showcase Build',
            period: 'Jan 2025',
            year: '2025',
            discipline: 'WordPress & CMS',
            takeaway:
                'Structured Elementor layout system with responsive custom CSS tokens.',
            summary:
                'Built a responsive WordPress education showcase in Elementor with custom CSS layout refinement.',
            tags: ['WordPress', 'Elementor', 'CSS'],
            link: 'https://dev-educavo-shakilnwz.pantheonsite.io',
        },
        {
            tier: 'archive',
            slug: 'lifkoach-landing-system',
            title: 'Lifkoach Conversion Landing Build',
            period: 'Aug - Sep 2024',
            year: '2024',
            discipline: 'WordPress & CMS',
            takeaway:
                'High-clarity responsive Breakdance landing page with minimal CSS overhead.',
            summary:
                'Created a fast, responsive landing page using WordPress, Breakdance Builder, and custom CSS.',
            tags: ['WordPress', 'Breakdance', 'CSS'],
            link: 'https://lifkoach.eliteabu.com',
        },
        {
            tier: 'archive',
            slug: 'eliteabu-custom-wp',
            title: 'EliteAbu Custom Motion & PHP Site',
            period: 'May - Jun 2024',
            year: '2024',
            discipline: 'WordPress & CMS',
            takeaway:
                'Bespoke Breakdance site pairing custom PHP rendering with JS motion.',
            summary:
                'Built a custom WordPress site in Breakdance Builder with tailored PHP and JavaScript motion.',
            tags: ['WordPress', 'Breakdance', 'PHP', 'CSS'],
            link: 'https://shakil.eliteabu.com',
        },
    ])
);

const FLAGSHIP_DOSSIERS: readonly FlagshipDossier[] = Object.freeze(
    WORK_ENTRIES.filter(
        (entry): entry is FlagshipDossier => entry.tier === 'flagship'
    )
);

const ARCHIVE_PROJECTS: readonly ArchiveProject[] = Object.freeze(
    WORK_ENTRIES.filter(
        (entry): entry is ArchiveProject => entry.tier === 'archive'
    )
);

export function getWorkEntries(): readonly WorkEntry[] {
    return WORK_ENTRIES;
}

export function getFlagshipDossiers(): readonly FlagshipDossier[] {
    return FLAGSHIP_DOSSIERS;
}

export function getArchiveProjects(): readonly ArchiveProject[] {
    return ARCHIVE_PROJECTS;
}

export function getWorkCount(): number {
    return WORK_ENTRIES.length;
}
