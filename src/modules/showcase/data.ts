import { z } from 'zod';
import {
    type ArchiveProject,
    type FlagshipDossier,
    type ShowcaseEntry,
    ShowcaseEntrySchema,
} from './schemas';

const SHOWCASE_ENTRIES: readonly ShowcaseEntry[] = Object.freeze(
    z.array(ShowcaseEntrySchema).parse([
        {
            id: 'atroly-refactor',
            tier: 'flagship',
            index: 'DOSSIER 01',
            title: 'ThemeForest Atroly Architecture Refactor',
            period: 'Jul - Aug 2025',
            role: 'Frontend Refactor · CreativeHunk',
            discipline: 'Refactor & Perf',
            stack: ['HTML5', 'SCSS', 'Bootstrap', 'JavaScript'],
            link: 'https://preview.themeforest.net/item/atroly-attorney-lawyer-html-template/full_screen_preview/58756970',
            linkLabel: 'Inspect Live Preview',
            context:
                'Commercial ThemeForest legal-practice HTML template accumulated redundant SCSS partials, specificity collisions, and fragile slider and navbar DOM scripts prior to marketplace approval.',
            architectureDecision:
                'Reorganized SCSS variables and layout partials around predictable cascade layers, eliminated duplicate utility selectors, and isolated interactive carousel and responsive navigation bindings.',
            outcome:
                'Reduced compiled CSS footprint by 41% while resolving cross-viewport header collapse and slider alignment regressions.',
            technicalSpec: {
                rationale:
                    'Marketplace templates fail review when downstream buyers cannot override tokens without fighting !important chains. Refactoring the SCSS cascade made customization deterministic.',
                tradeoffs:
                    'Kept Bootstrap grid primitives to preserve marketplace buyer expectations rather than rewriting the layout engine from scratch.',
                implementationDetails: [
                    'Audited selector duplication across SCSS partials and consolidated shared spacing and color tokens.',
                    'Fixed mobile drawer z-index stacking and slider breakpoint resizing glitches.',
                    'Verified consistent rendering across desktop and narrow mobile viewports.',
                ],
            },
        },
        {
            id: 'monograph-portfolio-system',
            tier: 'flagship',
            index: 'DOSSIER 02',
            title: 'Architectural Monograph Portfolio System',
            period: '2026',
            role: 'Design & Architecture · Self-Directed',
            discipline: 'Frontend & UI',
            stack: [
                'Next.js 16',
                'React 19',
                'TypeScript',
                'Three.js',
                'Zod v4',
            ],
            link: 'https://shakilnwz.pages.dev',
            linkLabel: 'Live System',
            repoLink: 'https://github.com/shakilnwz/shakilnwz.github.io',
            context:
                'Replaced a heavy frosted-glass portfolio and bundled GLB emblem loader with a static-first architectural web system deployed on Cloudflare Pages.',
            architectureDecision:
                'Dropped React Three Fiber and GLTFLoader in favor of a framework-agnostic TypeScript WebGL engine (HarmonicEngine) loaded dynamically on the index route only, paired with strict Zod v4 data schemas and print-isolated A4 routes.',
            outcome:
                'Eliminated ~101 KB gzipped R3F overhead, removed 10+ MB of legacy binaries, and kept non-index and print chunks completely free of WebGL dependencies.',
            technicalSpec: {
                rationale:
                    'A portfolio must demonstrate engineering restraint in its own bundle. Procedural GLSL standing-wave contours remove network model fetches while expressing Physics and UI craft directly.',
                tradeoffs:
                    'Sacrificed a custom 3D logo mesh silhouette in exchange for instant first paint, deterministic reduced-motion SVG parity, and modular disposal.',
                implementationDetails: [
                    'Enforced ESLint module boundary rules restricting cross-module imports to public index.ts barrels.',
                    'Isolated contact email dispatch in a Cloudflare Pages Function with shared Zod v4 validation and honeypot suppression.',
                    'Configured Tailwind CSS v4 @theme inline tokens and A4 portrait @media print pagination rules.',
                ],
            },
        },
        {
            id: 'imaginesignage-saas',
            tier: 'flagship',
            index: 'DOSSIER 03',
            title: 'ImagineSignage SaaS Product Showcase',
            period: 'Mar - Apr 2025',
            role: 'WordPress & Frontend Engineer',
            discipline: 'WordPress & CMS',
            stack: ['WordPress', 'Elementor Pro', 'PHP', 'CSS'],
            link: 'https://imaginesignage.com',
            linkLabel: 'Visit Production Site',
            context:
                'Commercial digital signage SaaS platform needed a clear product marketing site capable of presenting hardware/cloud workflows cleanly across desktop and mobile buyers.',
            architectureDecision:
                'Structured modular Elementor Pro templates backed by lean custom PHP hooks and targeted CSS layout overrides rather than layering third-party animation or widget add-on packs.',
            outcome:
                'Shipped a cohesive, fast-loading commercial marketing presence with maintainable editor handoffs for the product team.',
            technicalSpec: {
                rationale:
                    'WordPress builds degrade rapidly when visual builders are stacked with overlapping third-party widget suites. Keeping extensions in minimal custom PHP preserves editability and speed.',
                tradeoffs:
                    'Used Elementor Pro container templates to empower non-technical marketing updates instead of authoring a bespoke Gutenberg block suite.',
                implementationDetails: [
                    'Built reusable feature-comparison and industry showcase sections with consistent spacing tokens.',
                    'Hardened responsive typography and media aspect ratios across mobile and tablet breakpoints.',
                ],
            },
        },
        {
            id: 'besomoy-portfolio',
            tier: 'archive',
            year: '2025',
            title: 'Besomoy Portfolio & Blog',
            takeaway:
                'Responsive designer portfolio and editorial blog built with Breakdance Builder and custom PHP templates.',
            discipline: 'WordPress & CMS',
            stack: ['WordPress', 'Breakdance', 'PHP'],
            link: 'https://besomoy.com',
        },
        {
            id: 'educavo-academy',
            tier: 'archive',
            year: '2025',
            title: 'Educavo Course Platform Build',
            takeaway:
                'Responsive multi-page education showcase implemented in Elementor with custom CSS layout normalization.',
            discipline: 'WordPress & CMS',
            stack: ['WordPress', 'Elementor', 'CSS'],
            link: 'https://dev-educavo-shakilnwz.pantheonsite.io',
        },
        {
            id: 'lifkoach-landing',
            tier: 'archive',
            year: '2024',
            title: 'Lifkoach Coaching Landing Page',
            takeaway:
                'Conversion-focused responsive landing architecture delivered in Breakdance Builder with zero plugin bloat.',
            discipline: 'WordPress & CMS',
            stack: ['WordPress', 'Breakdance', 'CSS'],
            link: 'https://lifkoach.eliteabu.com',
        },
        {
            id: 'eliteabu-web',
            tier: 'archive',
            year: '2024',
            title: 'EliteAbu Commercial Web Build',
            takeaway:
                'Custom WordPress site pairing Breakdance Builder structure with tailored PHP and JavaScript interactions.',
            discipline: 'WordPress & CMS',
            stack: ['WordPress', 'Breakdance', 'PHP', 'JavaScript'],
            link: 'https://shakil.eliteabu.com',
        },
    ])
);

export function getShowcaseEntries(): readonly ShowcaseEntry[] {
    return SHOWCASE_ENTRIES;
}

export function getFlagshipDossiers(): readonly FlagshipDossier[] {
    return SHOWCASE_ENTRIES.filter(
        (entry): entry is FlagshipDossier => entry.tier === 'flagship'
    );
}

export function getArchiveProjects(): readonly ArchiveProject[] {
    return SHOWCASE_ENTRIES.filter(
        (entry): entry is ArchiveProject => entry.tier === 'archive'
    );
}

export function getShowcaseCount(): number {
    return SHOWCASE_ENTRIES.length;
}
