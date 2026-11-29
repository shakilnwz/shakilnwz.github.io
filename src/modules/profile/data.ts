import { z } from 'zod';
import {
    type BiodataContent,
    BiodataContentSchema,
    type CapabilityItem,
    CapabilityItemSchema,
    type CareerTrajectoryItem,
    CareerTrajectoryItemSchema,
    type FocusTrack,
    FocusTrackSchema,
    type OperatingPrinciple,
    OperatingPrincipleSchema,
    type PracticeTelemetryItem,
    PracticeTelemetryItemSchema,
    type ResumeContent,
    ResumeContentSchema,
} from './schemas';

const FocusTracksSchema = z.array(FocusTrackSchema);
const PracticeTelemetrySchema = z.array(PracticeTelemetryItemSchema).length(4);
const CapabilitiesSchema = z.array(CapabilityItemSchema).length(3);
const CareerTrajectorySchema = z.array(CareerTrajectoryItemSchema).length(3);
const OperatingPrinciplesSchema = z.array(OperatingPrincipleSchema).length(4);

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

const PRACTICE_TELEMETRY: readonly PracticeTelemetryItem[] = Object.freeze(
    PracticeTelemetrySchema.parse([
        {
            index: '01',
            label: 'CURRENT',
            value: 'Frontend Developer, Genforge LLC',
            detail: 'May 2026 - Present',
        },
        {
            index: '02',
            label: 'BASELINE',
            value: 'Dhaka, Bangladesh',
            detail: 'UTC+6',
            liveClock: true,
        },
        {
            index: '03',
            label: 'FOCUS',
            value: 'Next.js · TypeScript · Design Systems · Three.js',
            detail: 'Static-first web architecture',
        },
        {
            index: '04',
            label: 'CREDENTIALS',
            value: 'BSc Physics (2022)',
            detail: 'QA & Production Web Delivery',
        },
    ])
);

const CAPABILITIES: readonly CapabilityItem[] = Object.freeze(
    CapabilitiesSchema.parse([
        {
            index: '01',
            title: 'Interface & Systems Architecture',
            summary:
                'Production React 19, Next.js App Router, strict TypeScript, Tailwind CSS v4 token systems, and accessible WCAG 2.1 AA component primitives.',
            stack: ['React 19', 'Next.js 16', 'TypeScript', 'Tailwind CSS v4'],
            standard: 'Zero runtime CSS-in-JS; deterministic static output.',
        },
        {
            index: '02',
            title: 'Interactive Graphics & Motion',
            summary:
                'Vanilla Three.js scenes, extruded 3D GLTF brand marks, custom GLSL shaders, GSAP choreography, and native CSS transitions.',
            stack: ['Three.js', 'GLSL Shaders', 'GLTFLoader', 'GSAP'],
            standard:
                'Route-isolated WebGL lifecycle; full reduced-motion SVG parity.',
        },
        {
            index: '03',
            title: 'Commercial Web & Edge Delivery',
            summary:
                'Laravel and PHP application logic, custom WordPress engineering (Breakdance, Elementor, PHP), and Cloudflare Pages Functions.',
            stack: ['WordPress', 'PHP / Laravel', 'Zod v4', 'Cloudflare Pages'],
            standard:
                'Resilient boundary validation, maintainable handoffs, zero CMS bloat.',
        },
    ])
);

const CAREER_TRAJECTORY: readonly CareerTrajectoryItem[] = Object.freeze(
    CareerTrajectorySchema.parse([
        {
            period: '2026 - Present',
            role: 'Frontend Developer',
            organization: 'Genforge LLC',
            location: 'Dhaka, Bangladesh',
            summary:
                'Architect and maintain production web applications using modern frontend tooling, accessible UI primitives, and disciplined TypeScript workflows.',
        },
        {
            period: '2023 - 2026',
            role: 'Independent Web & WordPress Engineer',
            organization: 'Freelance Marketplace · Future Innovation Ltd.',
            location: 'Remote',
            summary:
                'Delivered responsive commercial websites, ThemeForest CSS/JS refactors, custom PHP extensions, and WooCommerce builds across Elementor and Breakdance.',
        },
        {
            period: '2017 - 2022',
            role: 'Senior QA Inspector & BSc Physics',
            organization: 'KM International GmbH · Satkhira Govt. College',
            location: 'Satkhira & Coxs Bazar',
            summary:
                'Combined laboratory quality inspection, HACCP compliance, and structured data-collection workflows with BSc Physics analytical training (graduated 2022).',
        },
    ])
);

const OPERATING_PRINCIPLES: readonly OperatingPrinciple[] = Object.freeze(
    OperatingPrinciplesSchema.parse([
        {
            index: '01',
            title: 'Static until proven dynamic',
            detail: 'Default to pre-rendered HTML and edge functions before adding server state or runtime databases.',
        },
        {
            index: '02',
            title: 'Measure bundle cost before abstracting',
            detail: 'Prefer thin, directly inspectable modules over wrapper libraries when payload or frame budget matters.',
        },
        {
            index: '03',
            title: 'Accessibility is structural, not decorative',
            detail: 'Keyboard traversal, visible focus geometry, semantic landmarks, and reduced-motion fallbacks belong in the base component.',
        },
        {
            index: '04',
            title: 'Validate boundaries at the edge',
            detail: 'Enforce shared Zod schemas across client forms, static datasets, and Cloudflare Pages Functions.',
        },
    ])
);

const parsedResume: ResumeContent = Object.freeze(
    ResumeContentSchema.parse({
        skills: [
            'React 19',
            'Next.js',
            'TypeScript',
            'Tailwind CSS',
            'Three.js / GLSL',
            'Vue.js',
            'Alpine.js',
            'Laravel / PHP',
            'WordPress',
            'Breakdance',
            'Quality Assurance & Analysis',
            'Zod Validation',
        ],
        interests: [
            'Linux',
            'Laravel',
            'LLM Systems',
            'Open Source Alternatives',
            'Renewable Energy',
            'Astrophysics',
            'Music',
        ],
        education: [
            {
                class: 'BSc',
                major: 'Physics',
                institute: 'Satkhira Govt. College, Satkhira',
                passYear: 2022,
                result: '',
            },
            {
                class: 'HSC',
                major: 'Science',
                institute: 'Shimanta Adarsha College, Satkhira',
                passYear: 2014,
                result: '',
            },
        ],
        language: [
            {
                name: 'Bengali',
                fluency: 'Native',
            },
            {
                name: 'English',
                fluency: 'Fluent in Reading, Writing, Speaking',
            },
        ],
        workExp: [
            {
                jobtitle: 'Frontend Developer',
                company: 'Genforge LLC',
                location: 'Dhaka',
                startdate: 'May 2026',
                enddate: 'Present',
                achievements: [
                    'Build and maintain production web applications using React, Next.js, Vue.js, and TypeScript.',
                    'Collaborate on design systems, UI/UX implementation, and measurable performance improvements.',
                    'Write maintainable, accessible front-end code aligned with strict type and testing standards.',
                ],
            },
            {
                jobtitle: 'Independent Web & WordPress Engineer',
                company:
                    'Freelance Marketplace <br> Future Innovation Ltd. <br> Genforge.com',
                location: 'Remote',
                startdate: 'April 2023',
                enddate: 'January 2026',
                achievements: [
                    'Engineered fast, responsive commercial sites using WordPress, Breakdance, and Elementor.',
                    'Refactored HTML/SCSS/JS templates and customized themes using PHP and JavaScript.',
                    'Configured WooCommerce storefronts, interactive CSS/JS animations, and deployment hardening.',
                ],
            },
            {
                jobtitle: 'QA Inspector, Senior QA Inspector',
                company: 'KM International GmbH (Organic Shrimp Project)',
                location: "Satkhira <br> Cox's Bazar",
                startdate: 'September 2017',
                enddate: 'December 2022',
                achievements: [
                    'Maintained hatchery, farm environment, and product quality standards with corrective action plans.',
                    'Developed structured data-collection workflows to deliver targeted operational guidance.',
                    'Enforced HACCP compliance and controlled laboratory testing protocols across production teams.',
                ],
            },
        ],
    })
);

const parsedBiodata: BiodataContent = Object.freeze(
    BiodataContentSchema.parse({
        name: 'Shakil Nawaz',
        title: 'Frontend & Design Engineer',
        website: {
            label: 'shakilnwz.pages.dev',
            url: 'https://shakilnwz.pages.dev',
        },
        bio: 'Physics-trained frontend and design engineer at Genforge LLC building static-first React and Next.js interfaces, design systems, interactive WebGL graphics, and commercial PHP and WordPress builds.',
        personalInfoLabels: [
            'Date of Birth',
            'Blood Group',
            'Height',
            'Marital Status',
            'Religion',
            'Nationality',
            'Gender',
        ],
        personalInfoRows: [
            '04-Nov-1997',
            'O+',
            '5\' 4"',
            'Unmarried',
            'Islam',
            'Bangladeshi',
            'Male',
        ],
        family: {
            fatherName: 'Alamgir Hosen',
            motherName: 'Sabina Yeasmin',
        },
        address: {
            present: 'Dhaka, Bangladesh',
            permanent: 'Satkhira, Khulna, Bangladesh',
        },
        contact: {
            email: 'shakilnwz@gmail.com',
            phone: '+880 179 190 7711',
            whatsapp: '+880 179 190 7711',
            whatsappUrl: 'https://wa.me/8801791907711',
            linkedin: 'linkedin.com/in/shakilnwz',
            linkedinUrl: 'https://linkedin.com/in/shakilnwz',
            github: 'github.com/shakilnwz',
            githubUrl: 'https://github.com/shakilnwz',
            discord: 'Discord',
            discordUrl: 'https://discord.com/channels/@me/shakilnwz',
        },
        education: [
            {
                class: 'BSc',
                major: 'Physics',
                institute: 'Satkhira Govt. College, Satkhira',
                passYear: 2022,
            },
            {
                class: 'HSC',
                major: 'Science',
                institute: 'Shimanta Adarsha College, Satkhira',
                passYear: 2014,
            },
        ],
        workHistory: [
            {
                jobtitle: 'Frontend Developer',
                company: 'Genforge LLC',
                location: 'Dhaka',
                startdate: 'May 2026',
                enddate: 'Present',
            },
            {
                jobtitle: 'Independent Web & WordPress Engineer',
                company: 'Freelance Marketplace / Future Innovation Ltd.',
                location: 'Remote',
                startdate: 'April 2023',
                enddate: 'January 2026',
            },
            {
                jobtitle: 'QA Inspector, Senior QA Inspector',
                company: 'KM International GmbH (Organic Shrimp Project)',
                location: "Satkhira, Cox's Bazar",
                startdate: 'September 2017',
                enddate: 'December 2022',
            },
        ],
    })
);

export function getFocusTracks(): readonly FocusTrack[] {
    return FOCUS_TRACKS;
}

export function getPracticeTelemetry(): readonly PracticeTelemetryItem[] {
    return PRACTICE_TELEMETRY;
}

export function getCapabilities(): readonly CapabilityItem[] {
    return CAPABILITIES;
}

export function getCareerTrajectory(): readonly CareerTrajectoryItem[] {
    return CAREER_TRAJECTORY;
}

export function getOperatingPrinciples(): readonly OperatingPrinciple[] {
    return OPERATING_PRINCIPLES;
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
