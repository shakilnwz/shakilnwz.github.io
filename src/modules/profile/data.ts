import { z } from 'zod';
import {
    type BiodataContent,
    BiodataContentSchema,
    type CapabilityItem,
    CapabilityItemSchema,
    type CareerTrajectoryRow,
    CareerTrajectoryRowSchema,
    type OperatingPrinciple,
    OperatingPrincipleSchema,
    type ProfileOverview,
    ProfileOverviewSchema,
    type ResumeContent,
    ResumeContentSchema,
    type TelemetryCell,
    TelemetryCellSchema,
} from './schemas';

const PROFILE_OVERVIEW: ProfileOverview = Object.freeze(
    ProfileOverviewSchema.parse({
        name: 'Shakil Nawaz',
        role: 'Frontend Developer, Genforge LLC',
        location: 'Dhaka, Bangladesh',
        email: 'shakilnwz@gmail.com',
        website: {
            label: 'shakilnwz.pages.dev',
            url: 'https://shakilnwz.pages.dev',
        },
        github: {
            label: 'github.com/shakilnwz',
            url: 'https://github.com/shakilnwz',
        },
        linkedin: {
            label: 'linkedin.com/in/shakilnwz',
            url: 'https://linkedin.com/in/shakilnwz',
        },
        heroKicker: 'SHAKIL NAWAZ · FRONTEND & DESIGN ENGINEER · DHAKA',
        heroHeadline: 'Web interfaces engineered with physical precision.',
        heroLead:
            'Frontend Developer at Genforge LLC applying Physics and QA analytical rigor to static-first React and Next.js architecture, design systems, and interactive WebGL.',
        responseExpectation:
            'Direct email and inquiry dispatches are reviewed daily from Dhaka (UTC+6), typically answered within one business day.',
        aboutLead:
            'BSc in Physics, five years of laboratory and field QA discipline, three years of commercial web delivery, and production frontend engineering at Genforge LLC.',
        aboutNarrative: [
            'Training in Physics builds a habit of modeling systems from boundary conditions and falsifying assumptions through measurement. Before shipping web interfaces, five years as a QA Inspector and Senior QA Inspector required designing repeatable data-collection workflows, auditing environments against strict standards, and isolating defects before they reached production.',
            'Between 2023 and early 2026, independent commercial delivery across WordPress, PHP, CSS architecture, and JavaScript sharpened execution under real client constraints: fast handoffs, lean CSS refactors, and accessible responsive layouts.',
            'Since May 2026 as a Frontend Developer at Genforge LLC, that analytical baseline drives component architecture, TypeScript state modeling, design-system tokenization, and disciplined performance budgets across React, Next.js, and Vue.',
        ],
    })
);

const TELEMETRY_CELLS: readonly TelemetryCell[] = Object.freeze(
    z.array(TelemetryCellSchema).parse([
        {
            index: '01 / CURRENT',
            label: 'Role',
            value: 'Frontend Developer, Genforge LLC',
            detail: 'May 2026 - Present',
        },
        {
            index: '02 / BASELINE',
            label: 'Location',
            value: 'Dhaka, Bangladesh',
            detail: 'UTC+6',
            liveClock: true,
        },
        {
            index: '03 / FOCUS',
            label: 'Architecture',
            value: 'Next.js · TypeScript · Design Systems · Three.js',
            detail: 'Static-first web engineering',
        },
        {
            index: '04 / CREDENTIALS',
            label: 'Foundation',
            value: 'BSc Physics (2022) · QA & Web Delivery',
            detail: 'Analytical rigor & production shipping',
        },
    ])
);

const CAPABILITIES_LEDGER: readonly CapabilityItem[] = Object.freeze(
    z.array(CapabilityItemSchema).parse([
        {
            index: '01 / INTERFACE & SYSTEMS ARCHITECTURE',
            title: 'Interface & Systems Architecture',
            stack: 'React 19, Next.js App Router, strict TypeScript, Tailwind CSS v4 token systems, semantic WCAG 2.1 AA primitives.',
            standard:
                'Standard: Zero runtime CSS-in-JS; deterministic static output.',
        },
        {
            index: '02 / INTERACTIVE GRAPHICS & MOTION',
            title: 'Interactive Graphics & Motion',
            stack: 'Vanilla Three.js, custom GLSL shaders, GSAP choreography, CSS View Transitions.',
            standard:
                'Standard: Sub-180 KB JS discipline; full prefers-reduced-motion SVG parity.',
        },
        {
            index: '03 / COMMERCIAL WEB & EDGE DELIVERY',
            title: 'Commercial Web & Edge Delivery',
            stack: 'Laravel/PHP, custom WordPress (Breakdance/Elementor/PHP), Cloudflare Pages & Functions.',
            standard:
                'Standard: Resilient validation (Zod v4), maintainable handoffs, zero CMS bloat.',
        },
    ])
);

const CAREER_TRAJECTORY: readonly CareerTrajectoryRow[] = Object.freeze(
    z.array(CareerTrajectoryRowSchema).parse([
        {
            period: '2026 - Present',
            role: 'Frontend Developer',
            organization: 'Genforge LLC',
            location: 'Dhaka, Bangladesh',
            summary:
                'Architecting maintainable frontend systems across modern JavaScript frameworks, typed UI primitives, accessibility compliance, and performance optimization.',
        },
        {
            period: '2023 - 2026',
            role: 'Independent Web & WordPress Engineer',
            organization: 'Commercial Client & Marketplace Delivery',
            location: 'Remote / Dhaka',
            summary:
                'Delivered production websites, SaaS marketing showcases, custom PHP/JS WordPress extensions, and ThemeForest CSS/JS refactors including a 41% stylesheet reduction on Atroly.',
        },
        {
            period: '2017 - 2022',
            role: 'BSc Physics & Senior QA Foundations',
            organization: 'Satkhira Govt. College · KM International GmbH',
            location: 'Satkhira & Coxs Bazar',
            summary:
                'Completed BSc in Physics (2022) alongside five years leading laboratory QA audits, HACCP compliance, and structured field data collection.',
        },
    ])
);

const OPERATING_PRINCIPLES: readonly OperatingPrinciple[] = Object.freeze(
    z.array(OperatingPrincipleSchema).parse([
        {
            index: '01',
            title: 'Static until proven dynamic',
            rationale:
                'Pre-render HTML, validate schemas at build time, and push edge mutations to isolated serverless functions rather than running idle backends.',
        },
        {
            index: '02',
            title: 'Measure bundle cost before adding abstractions',
            rationale:
                'Every wrapper library pays an execution and maintenance tax. Drop React Three Fiber or heavy CSS-in-JS when vanilla Three.js and CSS tokens solve the problem cleaner.',
        },
        {
            index: '03',
            title: 'Accessibility is structural, not decorative',
            rationale:
                'Keyboard focus order, WCAG 2.1 AA contrast, semantic landmarks, and reduced-motion parity belong in the initial markup rather than a late audit patch.',
        },
        {
            index: '04',
            title: 'Falsify assumptions with boundary tests',
            rationale:
                'Verify print pagination, narrow 320px viewports, WebGL context loss, and malformed inputs explicitly instead of assuming happy-path rendering.',
        },
    ])
);

const RESUME_CONTENT: ResumeContent = Object.freeze(
    ResumeContentSchema.parse({
        summary:
            'Frontend Developer at Genforge LLC with a BSc in Physics, five years of QA analytical discipline, and commercial experience shipping React, Next.js, TypeScript, Vue.js, and custom WordPress systems.',
        skills: [
            'React & Next.js',
            'TypeScript',
            'Vue.js & Alpine.js',
            'Tailwind CSS v4',
            'Three.js & GLSL',
            'WordPress & Breakdance',
            'PHP & Laravel',
            'Zod & Schema Design',
            'Accessibility (WCAG 2.1 AA)',
            'Quality Assurance & Analysis',
        ],
        interests: [
            'Linux',
            'Design Systems',
            'WebGL Shaders',
            'Open Source',
            'Astrophysics',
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
            { name: 'Bengali', fluency: 'Native' },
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
                    'Build and maintain production web applications using modern frontend tooling across React, Vue.js, and TypeScript.',
                    'Partner with product and design leads on UI architecture, accessibility, and Core Web Vitals optimization.',
                    'Enforce modular component boundaries, typed state contracts, and maintainable codebase standards.',
                ],
            },
            {
                jobtitle: 'Independent Web & WordPress Developer',
                company: 'Commercial Clients · Future Innovation Ltd.',
                location: 'Remote',
                startdate: 'April 2023',
                enddate: 'January 2026',
                achievements: [
                    'Built responsive WordPress sites and SaaS product showcases using Breakdance, Elementor Pro, custom PHP, and JavaScript.',
                    'Refactored commercial frontend templates including ThemeForest Atroly, cutting stylesheet footprint by 41% while fixing layout and navigation defects.',
                    'Configured WooCommerce flows, security hardening, and zero-bloat deployment handoffs.',
                ],
            },
            {
                jobtitle: 'Senior QA Inspector',
                company: 'KM International GmbH (Organic Shrimp Project)',
                location: 'Satkhira & Coxs Bazar',
                startdate: 'September 2017',
                enddate: 'December 2022',
                achievements: [
                    'Designed and operated structured field data-collection workflows to guide hatchery and farm remediation decisions.',
                    'Audited laboratory test environments, enforced HACCP compliance, and trained production staff on quality protocols.',
                ],
            },
        ],
    })
);

const BIODATA_CONTENT: BiodataContent = Object.freeze(
    BiodataContentSchema.parse({
        name: 'Shakil Nawaz',
        title: 'Frontend & Design Engineer',
        website: {
            label: 'shakilnwz.pages.dev',
            url: 'https://shakilnwz.pages.dev',
        },
        shortBio:
            'Shakil Nawaz is a Frontend Developer at Genforge LLC in Dhaka, Bangladesh. Holding a BSc in Physics and a background in QA systems analysis, he builds static-first React and Next.js interfaces, design systems, and interactive WebGL graphics.',
        longBio:
            'Shakil Nawaz is a Frontend and Design Engineer based in Dhaka, Bangladesh, currently serving as Frontend Developer at Genforge LLC. After earning a BSc in Physics (2022) alongside five years in laboratory and field quality assurance, he spent three years delivering commercial WordPress, PHP, and frontend refactors before focusing on typed React, Next.js, Tailwind CSS token systems, and procedural Three.js graphics. His work emphasizes measurable performance budgets, WCAG 2.1 AA accessibility, and calm architectural clarity.',
        personalInfo: [
            { label: 'Date of Birth', value: '04-Nov-1997' },
            { label: 'Nationality', value: 'Bangladeshi' },
            { label: 'Blood Group', value: 'O+' },
            { label: 'Height', value: '5\' 4"' },
            { label: 'Marital Status', value: 'Unmarried' },
            { label: 'Religion', value: 'Islam' },
            { label: 'Gender', value: 'Male' },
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
                jobtitle: 'Independent Web Developer',
                company: 'Commercial Clients / Future Innovation Ltd.',
                location: 'Remote',
                startdate: 'April 2023',
                enddate: 'January 2026',
            },
            {
                jobtitle: 'QA Inspector, Senior QA Inspector',
                company: 'KM International GmbH (Organic Shrimp Project)',
                location: 'Satkhira & Coxs Bazar',
                startdate: 'September 2017',
                enddate: 'December 2022',
            },
        ],
    })
);

export function getProfileOverview(): ProfileOverview {
    return PROFILE_OVERVIEW;
}

export function getTelemetryCells(): readonly TelemetryCell[] {
    return TELEMETRY_CELLS;
}

export function getCapabilitiesLedger(): readonly CapabilityItem[] {
    return CAPABILITIES_LEDGER;
}

export function getCareerTrajectory(): readonly CareerTrajectoryRow[] {
    return CAREER_TRAJECTORY;
}

export function getOperatingPrinciples(): readonly OperatingPrinciple[] {
    return OPERATING_PRINCIPLES;
}

export function getResumeContent(): ResumeContent {
    return RESUME_CONTENT;
}

export function getBiodataContent(): BiodataContent {
    return BIODATA_CONTENT;
}
