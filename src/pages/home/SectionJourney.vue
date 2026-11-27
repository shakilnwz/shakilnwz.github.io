<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue';
import Section from '../../components/atoms/Section.vue';
import { gsap } from '../../plugins/gsap';
import { useThreeStage } from '../../composables/useThreeStage';

import journey from '../../assets/journey.json';
import alpinejsIcon from '../../assets/icons/alpinejs.svg';
import vueIcon from '../../assets/icons/vue.svg';
import tailwindIcon from '../../assets/icons/tailwind.svg';
import cssIcon from '../../assets/icons/css.svg';
import jsIcon from '../../assets/icons/js.svg';
import laravelIcon from '../../assets/icons/laravel.svg';
import wordpressIcon from '../../assets/icons/wordpress.svg';
import htmlIcon from '../../assets/icons/html.svg';
import phpIcon from '../../assets/icons/php.svg';

const { triggerFieldPulse } = useThreeStage();

const iconMap = {
    alpinejs: alpinejsIcon,
    vue: vueIcon,
    css: cssIcon,
    js: jsIcon,
    tailwind: tailwindIcon,
    laravel: laravelIcon,
    wordpress: wordpressIcon,
    html: htmlIcon,
    php: phpIcon,
};

const phaseMeta = {
    html: { year: '2023', phase: 'Markup' },
    css: { year: '2023', phase: 'Styling' },
    js: { year: '2023', phase: 'Interactivity' },
    php: { year: '2024', phase: 'Backend' },
    wordpress: { year: '2024', phase: 'CMS Systems' },
    tailwind: { year: '2024', phase: 'Utility UI' },
    laravel: { year: 'Active', phase: 'Full Stack' },
    vue: { year: 'Active', phase: 'SPA UI' },
    alpinejs: { year: '2025', phase: 'Lightweight JS' },
};

// Chronological timeline order from 2023 fundamentals to current stack
const chronologicalKeys = ['html', 'css', 'js', 'php', 'wordpress', 'tailwind', 'laravel', 'vue', 'alpinejs'];

const milestones = chronologicalKeys
    .filter((key) => journey[key])
    .map((key, index) => ({
        ...journey[key],
        step: String(index + 1).padStart(2, '0'),
        iconSrc: iconMap[key],
        year: phaseMeta[key]?.year ?? '',
        phase: phaseMeta[key]?.phase ?? '',
    }));

// Default active node near latest primary stack so the progress ribbon spans cleanly across the curve
const activeIndex = ref(milestones.findIndex((m) => m.name === 'vue'));
const activeMilestone = computed(() => milestones[activeIndex.value] ?? milestones[0]);
const progressRatio = computed(() =>
    milestones.length > 1 ? activeIndex.value / (milestones.length - 1) : 1
);

const sectionRef = ref(null);
const spotlightRef = ref(null);
const trackFillRef = ref(null);

let ctx = null;

async function selectMilestone(idx) {
    if (idx === activeIndex.value || idx < 0 || idx >= milestones.length) return;
    activeIndex.value = idx;
    triggerFieldPulse((idx / (milestones.length - 1)) * 0.7 - 0.35, -0.15);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    await nextTick();
    if (spotlightRef.value) {
        gsap.fromTo(
            spotlightRef.value.querySelectorAll('.stage-swap'),
            { y: 12, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.42,
                stagger: 0.045,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
            }
        );
    }

    if (trackFillRef.value) {
        gsap.to(trackFillRef.value, {
            scaleX: progressRatio.value,
            duration: 0.55,
            ease: 'expo.out',
        });
    }
}

function stepMilestone(delta) {
    const next = (activeIndex.value + delta + milestones.length) % milestones.length;
    selectMilestone(next);
}

onMounted(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!sectionRef.value) return;

    if (prefersReduced) {
        if (trackFillRef.value) {
            gsap.set(trackFillRef.value, { scaleX: progressRatio.value });
        }
        return;
    }

    ctx = gsap.context(() => {
        gsap.from('.journey-reveal', {
            y: 22,
            autoAlpha: 0,
            duration: 0.6,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: {
                trigger: sectionRef.value,
                start: 'top 86%',
                once: true,
            },
        });

        gsap.from('.journey-node-btn', {
            scale: 0.86,
            autoAlpha: 0,
            duration: 0.45,
            stagger: 0.045,
            ease: 'back.out(1.4)',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: {
                trigger: sectionRef.value,
                start: 'top 82%',
                once: true,
            },
        });

        if (trackFillRef.value) {
            gsap.fromTo(
                trackFillRef.value,
                { scaleX: 0 },
                {
                    scaleX: progressRatio.value,
                    duration: 0.9,
                    ease: 'expo.out',
                    scrollTrigger: {
                        trigger: sectionRef.value,
                        start: 'top 80%',
                        once: true,
                    },
                }
            );
        }
    }, sectionRef.value);
});

onUnmounted(() => {
    ctx?.revert();
});
</script>

<template>
    <Section id="skill-journey" contained class="relative">
        <div ref="sectionRef" class="space-y-8 sm:space-y-10">
            <!-- Section Header + Step Controls -->
            <div class="journey-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div class="space-y-2 max-w-xl">
                    <h2>Skill Journey</h2>
                    <p class="text-sm sm:text-base text-ink-muted leading-relaxed">
                        A chronological path from semantic markup in 2023 to Laravel, Vue, and production front-end systems.
                    </p>
                </div>

                <div class="flex items-center gap-2 shrink-0">
                    <span class="glass-pill rounded-full px-3 py-1 font-mono text-[11px] text-white">
                        {{ activeMilestone.step }} / {{ String(milestones.length).padStart(2, '0') }}
                    </span>
                    <button
                        type="button"
                        @click="stepMilestone(-1)"
                        aria-label="Previous milestone"
                        class="glass-pill inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-sm text-white hover:bg-white/[0.22] transition-colors"
                    >
                        ←
                    </button>
                    <button
                        type="button"
                        @click="stepMilestone(1)"
                        aria-label="Next milestone"
                        class="glass-pill inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-sm text-white hover:bg-white/[0.22] transition-colors"
                    >
                        →
                    </button>
                </div>
            </div>

            <!-- Interactive Two-Pane Frosted Stage -->
            <div class="journey-reveal grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
                <!-- Left: Active Milestone Spotlight Showcase -->
                <div
                    ref="spotlightRef"
                    class="lg:col-span-5 glass-panel rounded-2xl p-6 sm:p-7 relative overflow-hidden flex flex-col justify-between gap-6"
                >
                    <div
                        class="pointer-events-none absolute -top-20 -left-16 h-48 w-48 rounded-full blur-3xl opacity-45"
                        style="background: radial-gradient(circle, rgba(114, 135, 253, 0.35), rgba(14, 47, 115, 0.25) 55%, transparent 72%)"
                        aria-hidden="true"
                    />

                    <div class="relative space-y-5">
                        <div class="stage-swap flex items-center justify-between gap-3">
                            <span class="glass-pill rounded-full px-3 py-1 font-mono text-[11px] text-white">
                                {{ activeMilestone.date }}
                            </span>
                            <span class="font-mono text-xs text-brand-y">
                                {{ activeMilestone.phase }}
                            </span>
                        </div>

                        <div class="stage-swap flex items-center gap-4 pt-1">
                            <div class="glass-pill flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl">
                                <img
                                    class="h-8 w-8 object-contain"
                                    :src="activeMilestone.iconSrc"
                                    :alt="`${activeMilestone.title} icon`"
                                />
                            </div>
                            <div class="min-w-0">
                                <p class="font-mono text-[11px] text-ink-muted">
                                    STEP {{ activeMilestone.step }} · {{ activeMilestone.year }}
                                </p>
                                <h3 class="font-sans text-xl sm:text-2xl font-semibold text-white tracking-tight leading-snug">
                                    {{ activeMilestone.title }}
                                </h3>
                            </div>
                        </div>

                        <p class="stage-swap text-sm sm:text-base text-ink-muted leading-relaxed">
                            {{ activeMilestone.summary }}
                        </p>
                    </div>

                    <!-- Smooth Scrubbed Timeline Bar -->
                    <div class="relative space-y-2 pt-2">
                        <div class="flex items-center justify-between font-mono text-[11px] text-ink-muted">
                            <span>Feb 2023</span>
                            <span>Present</span>
                        </div>
                        <div class="h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
                            <div
                                ref="trackFillRef"
                                class="h-full w-full origin-left rounded-full bg-gradient-to-r from-brand-primary to-brand-y"
                            />
                        </div>
                    </div>
                </div>

                <!-- Right: Interactive 9-Milestone Constellation Grid -->
                <div class="lg:col-span-7 glass-panel rounded-2xl p-4 sm:p-6 flex flex-col justify-between gap-4">
                    <div
                        role="tablist"
                        aria-label="Chronological skill milestones"
                        class="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
                    >
                        <button
                            v-for="(item, index) in milestones"
                            :key="item.name"
                            type="button"
                            role="tab"
                            :aria-selected="activeIndex === index"
                            @click="selectMilestone(index)"
                            :class="[
                                'journey-node-btn group cursor-pointer rounded-xl p-3.5 text-left transition-[border-color] duration-150 flex items-center sm:flex-col sm:items-start justify-between gap-3',
                                activeIndex === index
                                    ? 'bg-white/[0.15] backdrop-blur-xl text-white border border-white/[0.22]'
                                    : 'bg-white/[0.03] hover:bg-white/[0.08] text-ink-muted hover:text-white border border-transparent',
                            ]"
                        >
                            <div class="flex items-center justify-between w-full gap-2">
                                <img
                                    class="h-6 w-6 object-contain shrink-0 transition-transform duration-200 group-hover:scale-110"
                                    :src="item.iconSrc"
                                    :alt="`${item.title} icon`"
                                    loading="lazy"
                                />
                                <span
                                    :class="[
                                        'font-mono text-[10px]',
                                        activeIndex === index ? 'text-brand-y' : 'text-ink-muted/75',
                                    ]"
                                >
                                    {{ item.step }}
                                </span>
                            </div>

                            <div class="min-w-0 w-full space-y-0.5">
                                <p class="font-sans text-[13px] font-medium text-white leading-snug">
                                    {{ item.title }}
                                </p>
                                <p class="font-mono text-[11px] text-ink-muted truncate">
                                    {{ item.date }}
                                </p>
                            </div>
                        </button>
                    </div>

                    <div class="flex items-center justify-between pt-2 font-mono text-[11px] text-ink-muted">
                        <span>Select any stack node to inspect</span>
                        <span class="text-white/75">{{ milestones.length }} Milestones</span>
                    </div>
                </div>
            </div>
        </div>
    </Section>
</template>
