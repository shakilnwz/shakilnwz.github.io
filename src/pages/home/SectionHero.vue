<script setup>
import { ref, computed, inject, nextTick, onMounted, onUnmounted } from 'vue';
import Section from '../../components/atoms/Section.vue';
import Button from '../../components/atoms/Button.vue';
import { gsap, SplitText } from '../../plugins/gsap';
import { useThreeStage } from '../../composables/useThreeStage';
import projects from '../../assets/projects.json';
import journey from '../../assets/journey.json';

const iconList = inject('icons');
const { triggerFieldPulse } = useThreeStage();

const heroRef = ref(null);
const titleRef = ref(null);
const consoleCardRef = ref(null);
const consoleBodyRef = ref(null);
const reticleRef = ref(null);

const spotPos = ref({ x: 75, y: 20, active: false });

const coreStack = ['Vue 3', 'JavaScript', 'Tailwind CSS', 'PHP', 'Laravel', 'WordPress'];

const domains = [
    {
        id: 'frontend',
        code: '01',
        label: 'Frontend',
        stack: 'VUE · JS · TAILWIND',
        pulse: [0.32, 0.14],
        summary: 'Clean component code, responsive layouts, and accessible interactive flows across desktop and mobile.',
        rows: [
            { name: 'Vue.js', detail: 'Single-page apps & state', level: 0.94 },
            { name: 'JavaScript', detail: 'DOM interaction & motion', level: 0.95 },
            { name: 'Tailwind CSS', detail: 'Responsive UI systems', level: 0.96 },
        ],
    },
    {
        id: 'backend',
        code: '02',
        label: 'Backend',
        stack: 'PHP · LARAVEL · VITE',
        pulse: [0.46, 0.0],
        summary: 'Structured full-stack applications, clean routing, and fast asset pipelines built to maintain easily.',
        rows: [
            { name: 'PHP', detail: 'Custom modules & logic', level: 0.9 },
            { name: 'Laravel', detail: 'Routes, data & templating', level: 0.88 },
            { name: 'Tooling', detail: 'Vite, pnpm & automation', level: 0.91 },
        ],
    },
    {
        id: 'wordpress',
        code: '03',
        label: 'WordPress',
        stack: 'WP · ELEMENTOR · PHP',
        pulse: [0.58, -0.16],
        summary: 'Production client websites, SaaS product showcases, and custom-coded builder templates.',
        rows: [
            { name: 'Elementor Pro', detail: 'SaaS & business sites', level: 0.93 },
            { name: 'Breakdance', detail: 'Custom animated layouts', level: 0.9 },
            { name: 'Custom PHP', detail: 'Theme refactors & hooks', level: 0.92 },
        ],
    },
];

const activeDomainId = ref('frontend');
const activeDomain = computed(() => domains.find((d) => d.id === activeDomainId.value) ?? domains[0]);
const projectCountLabel = computed(() => String(projects.length).padStart(2, '0'));
const milestoneCountLabel = computed(() => String(Object.keys(journey).length).padStart(2, '0'));

const spotlightStyle = computed(() => ({
    background: `radial-gradient(240px circle at ${spotPos.value.x}% ${spotPos.value.y}%, rgba(114, 135, 253, 0.16), rgba(14, 47, 115, 0.08) 45%, transparent 72%)`,
    opacity: spotPos.value.active ? 1 : 0.45,
}));

function onCardPointerMove(event) {
    if (!consoleCardRef.value) return;
    const rect = consoleCardRef.value.getBoundingClientRect();
    spotPos.value = {
        x: ((event.clientX - rect.left) / rect.width) * 100,
        y: ((event.clientY - rect.top) / rect.height) * 100,
        active: true,
    };
}

function onCardPointerLeave() {
    spotPos.value = { ...spotPos.value, active: false };
}

let ctx = null;
let splitInstance = null;

async function selectDomain(domain) {
    const isChanged = activeDomainId.value !== domain.id;
    activeDomainId.value = domain.id;
    triggerFieldPulse(domain.pulse[0], domain.pulse[1]);

    if (!isChanged || !consoleBodyRef.value) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (reticleRef.value) {
        gsap.to(reticleRef.value, {
            rotation: '+=75',
            duration: 0.65,
            ease: 'expo.out',
        });
    }

    await nextTick();
    if (!consoleBodyRef.value) return;

    gsap.fromTo(
        consoleBodyRef.value.querySelectorAll('.console-row'),
        { x: -10, opacity: 0 },
        {
            x: 0,
            opacity: 1,
            duration: 0.36,
            stagger: 0.05,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
        }
    );

    gsap.fromTo(
        consoleBodyRef.value.querySelectorAll('.console-bar'),
        { scaleX: 0 },
        {
            scaleX: 1,
            duration: 0.6,
            stagger: 0.06,
            ease: 'expo.out',
            clearProps: 'transform',
        }
    );
}

onMounted(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.value) return;

    ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

        if (titleRef.value) {
            splitInstance = new SplitText(titleRef.value, { type: 'words,chars' });
            tl.from(splitInstance.chars, {
                yPercent: 52,
                rotationX: -48,
                transformPerspective: 760,
                autoAlpha: 0,
                duration: 0.7,
                stagger: 0.024,
                clearProps: 'transform,opacity,visibility',
            });
        }

        if (reticleRef.value) {
            const rings = reticleRef.value.querySelectorAll('.reticle-stroke');
            rings.forEach((node) => {
                const len = node.getTotalLength?.() || 96;
                gsap.set(node, { strokeDasharray: len, strokeDashoffset: len });
            });
            tl.to(
                rings,
                {
                    strokeDashoffset: 0,
                    duration: 0.9,
                    stagger: 0.08,
                    ease: 'power2.out',
                },
                0.08
            );
        }

        tl.from(
            '.hero-stagger',
            {
                y: 18,
                autoAlpha: 0,
                duration: 0.6,
                stagger: 0.055,
                clearProps: 'transform,opacity,visibility',
            },
            0.06
        );

        tl.from(
            '.console-bar',
            {
                scaleX: 0,
                duration: 0.78,
                stagger: 0.075,
                ease: 'expo.out',
                clearProps: 'transform',
            },
            0.22
        );
    }, heroRef.value);
});

onUnmounted(() => {
    splitInstance?.revert();
    ctx?.revert();
});
</script>

<template>
    <Section id="hero" contained compact class="relative">
        <div
            ref="heroRef"
            class="flex flex-col justify-between gap-7 sm:gap-10 min-h-[calc(100svh-8.5rem)]"
        >
            <!-- Main Two-Column Composition (Zero Logo in Hero) -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-14 items-center my-auto">
                <!-- Left: Engineering Identity & Narrative -->
                <div class="lg:col-span-7 space-y-5 sm:space-y-6">
                    <div class="hero-stagger inline-flex items-center gap-2.5 glass-pill rounded-full px-3.5 py-1.5 font-mono text-xs text-white">
                        <span class="relative flex h-2 w-2" aria-hidden="true">
                            <span class="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-y opacity-65" />
                            <span class="relative inline-flex rounded-full h-2 w-2 bg-brand-y" />
                        </span>
                        <span>Frontend Developer @ Genforge LLC</span>
                    </div>

                    <div class="space-y-3 sm:space-y-4">
                        <h1
                            ref="titleRef"
                            class="font-sans text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-tight text-white leading-[1.01]"
                        >
                            Shakil Nawaz
                        </h1>
                        <p class="hero-stagger text-lg sm:text-2xl text-zinc-200 font-medium max-w-2xl leading-snug">
                            Building
                            <span class="text-brand-y">responsive web applications</span>,
                            interactive interfaces, and full-stack software.
                        </p>
                    </div>

                    <p class="hero-stagger text-sm sm:text-base text-ink-muted max-w-xl leading-relaxed">
                        Specialized in JavaScript, Vue, Tailwind CSS, PHP, and Laravel, turning product ideas into reliable, tactile experiences across production sites and custom web tools.
                    </p>

                    <!-- Core Stack Tags -->
                    <ul class="hero-stagger flex flex-wrap gap-2" aria-label="Core technologies">
                        <li
                            v-for="item in coreStack"
                            :key="item"
                            class="glass-pill rounded-lg px-3 py-1 font-mono text-xs text-white"
                        >
                            {{ item }}
                        </li>
                    </ul>

                    <!-- Primary Actions -->
                    <div class="hero-stagger flex flex-col sm:flex-row flex-wrap gap-3 pt-1">
                        <Button
                            text="Explore Projects"
                            href="/projects"
                            :svgd="iconList.projects"
                        />
                        <Button
                            secondary
                            text="About Me"
                            href="/about"
                            :svgd="iconList.about"
                        />
                        <Button
                            secondary
                            text="Résumé"
                            href="/resume"
                            :svgd="iconList.pdf"
                        />
                    </div>
                </div>

                <!-- Right: Smoked Frosted Glass Interactive Focus Card -->
                <div class="hero-stagger lg:col-span-5">
                    <div
                        ref="consoleCardRef"
                        @pointermove="onCardPointerMove"
                        @pointerleave="onCardPointerLeave"
                        class="glass-panel rounded-2xl p-5 sm:p-6 relative overflow-hidden"
                    >
                        <div
                            class="pointer-events-none absolute inset-0 transition-opacity duration-300"
                            :style="spotlightStyle"
                            aria-hidden="true"
                        />

                        <!-- Card Header + Kinetic Reticle -->
                        <div class="relative flex items-center justify-between gap-3 pb-4">
                            <div class="flex items-center gap-3">
                                <svg
                                    ref="reticleRef"
                                    viewBox="0 0 32 32"
                                    class="h-7 w-7 shrink-0"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <circle
                                        cx="16"
                                        cy="16"
                                        r="13"
                                        stroke="#0E2F73"
                                        stroke-width="1.5"
                                        class="reticle-stroke"
                                    />
                                    <circle
                                        cx="16"
                                        cy="16"
                                        r="7.5"
                                        stroke="#7287FD"
                                        stroke-width="1.25"
                                        class="reticle-stroke"
                                    />
                                    <path
                                        d="M16 1v5M16 26v5M1 16h5M26 16h5"
                                        stroke="#7287FD"
                                        stroke-width="1.25"
                                        stroke-linecap="round"
                                        class="reticle-stroke"
                                    />
                                </svg>
                                <div>
                                    <p class="font-mono text-xs text-ink-muted">
                                        Focus Areas
                                    </p>
                                    <p class="font-mono text-xs text-white">
                                        {{ activeDomain.code }} · {{ activeDomain.label }}
                                    </p>
                                </div>
                            </div>

                            <span class="rounded-full bg-white/[0.05] px-2.5 py-0.5 font-mono text-[10px] text-brand-y">
                                {{ activeDomain.stack }}
                            </span>
                        </div>

                        <!-- Interactive Domain Switcher -->
                        <div
                            role="tablist"
                            aria-label="Engineering discipline focus"
                            class="relative grid grid-cols-3 gap-1 rounded-xl bg-white/[0.03] p-1"
                        >
                            <button
                                v-for="domain in domains"
                                :key="domain.id"
                                type="button"
                                role="tab"
                                :aria-selected="activeDomainId === domain.id"
                                @click="selectDomain(domain)"
                                :class="[
                                    'cursor-pointer rounded-lg px-2.5 py-2 font-mono text-xs transition-colors duration-150',
                                    activeDomainId === domain.id
                                        ? 'bg-brand-primary/85 text-white'
                                        : 'text-ink-muted hover:text-white',
                                ]"
                            >
                                {{ domain.label }}
                            </button>
                        </div>

                        <!-- Dynamic Capability Rows -->
                        <div ref="consoleBodyRef" class="relative mt-5 space-y-4">
                            <p class="text-xs sm:text-sm text-ink-muted leading-relaxed">
                                {{ activeDomain.summary }}
                            </p>

                            <ul class="space-y-3.5">
                                <li
                                    v-for="row in activeDomain.rows"
                                    :key="row.name"
                                    class="console-row space-y-1.5"
                                >
                                    <div class="flex items-baseline justify-between gap-2">
                                        <span class="font-sans text-sm font-medium text-white">
                                            {{ row.name }}
                                        </span>
                                        <span class="font-mono text-[11px] text-ink-muted shrink-0">
                                            {{ row.detail }}
                                        </span>
                                    </div>
                                    <div class="h-1 w-full rounded-full bg-white/[0.08] overflow-hidden">
                                        <div
                                            class="console-bar h-full origin-left rounded-full bg-gradient-to-r from-brand-primary to-brand-y"
                                            :style="{ width: `${Math.round(row.level * 100)}%` }"
                                        />
                                    </div>
                                </li>
                            </ul>
                        </div>

                        <!-- Quiet Footer Summary -->
                        <div class="relative mt-5 pt-3.5 border-t border-white/[0.06] flex items-center justify-between gap-2 font-mono text-[11px] text-ink-muted">
                            <span>BSc Physics · QA Background</span>
                            <span class="text-brand-y">3+ Years Exp</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Bottom Scroll Indicator Rail -->
            <div class="hero-stagger flex items-center justify-between border-t border-white/[0.06] pt-3.5 font-mono text-[11px] text-ink-muted">
                <div class="inline-flex items-center gap-2.5">
                    <span
                        class="inline-block h-3.5 w-[2px] rounded-full bg-gradient-to-b from-brand-y to-brand-primary motion-safe:animate-pulse"
                        aria-hidden="true"
                    />
                    <span>Scroll to explore work</span>
                </div>
                <span class="text-white/70">
                    {{ projectCountLabel }} Projects · {{ milestoneCountLabel }} Milestones
                </span>
            </div>
        </div>
    </Section>
</template>
