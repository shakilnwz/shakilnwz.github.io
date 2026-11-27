<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue';
import Section from '../components/atoms/Section.vue';
import { gsap, Flip } from '../plugins/gsap';

import atroly from '../assets/projects/atroly.webp';
import besomoy from '../assets/projects/besomoy.webp';
import imaginesignage from '../assets/projects/imaginesignage.webp';
import eliteabu from '../assets/projects/eliteabu.webp';
import lifkoach from '../assets/projects/lifkoach.webp';
import educavo from '../assets/projects/educavo.webp';
import fccrwd from '../assets/projects/fccrwd.webp';
import projects from '../assets/projects.json';

const thumbs = { atroly, besomoy, imaginesignage, eliteabu, lifkoach, educavo, fccrwd };

const filters = [
    { id: 'all', label: 'All' },
    { id: 'wordpress', label: 'WordPress' },
    { id: 'frontend', label: 'Frontend & JS' },
    { id: 'css', label: 'HTML & CSS' },
];

const activeFilter = ref('all');
const containerRef = ref(null);
const gridRef = ref(null);

const filteredProjects = computed(() => {
    if (activeFilter.value === 'all') return projects;
    return projects.filter((p) => {
        const tags = p.tags.map((t) => t.toLowerCase());
        if (activeFilter.value === 'wordpress') {
            return tags.some((t) => t.includes('wordpress') || t.includes('elementor') || t.includes('breakdance'));
        }
        if (activeFilter.value === 'frontend') {
            return tags.some((t) => t.includes('js') || t.includes('scss') || t.includes('bootstrap'));
        }
        if (activeFilter.value === 'css') {
            return tags.some((t) => t === 'html' || t === 'css');
        }
        return true;
    });
});

const selectFilter = async (id) => {
    if (id === activeFilter.value) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !gridRef.value) {
        activeFilter.value = id;
        return;
    }

    const cards = gridRef.value.querySelectorAll('.archive-card');
    const state = Flip.getState(cards);
    activeFilter.value = id;
    await nextTick();

    Flip.from(state, {
        duration: 0.45,
        ease: 'power3.out',
        stagger: 0.04,
        absolute: false,
        onEnter: (elements) =>
            gsap.fromTo(elements, { autoAlpha: 0, scale: 0.96 }, { autoAlpha: 1, scale: 1, duration: 0.35 }),
        onLeave: (elements) => gsap.to(elements, { autoAlpha: 0, scale: 0.96, duration: 0.2 }),
    });
};

let ctx = null;

onMounted(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.value) return;

    ctx = gsap.context(() => {
        gsap.from('.projects-header-reveal', {
            y: 18,
            autoAlpha: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
        });

        gsap.from('.archive-card', {
            y: 26,
            autoAlpha: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
        });
    }, containerRef.value);
});

onUnmounted(() => {
    ctx?.revert();
});
</script>

<template>
    <Section contained class="min-h-[70vh]">
        <div ref="containerRef" class="space-y-8 sm:space-y-12">
            <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div class="space-y-3 max-w-2xl">
                    <h1 class="projects-header-reveal font-sans text-4xl sm:text-5xl font-semibold tracking-tight text-ink">
                        Projects
                    </h1>
                    <p class="projects-header-reveal text-sm sm:text-base text-ink-muted leading-relaxed">
                        Production websites, CSS refactors, and interactive front-end builds I have shipped over time.
                    </p>
                </div>

                <!-- Stack Filter Pills -->
                <div
                    class="projects-header-reveal flex flex-wrap lg:flex-nowrap shrink-0 gap-2"
                    role="group"
                    aria-label="Filter projects by stack"
                >
                    <button
                        v-for="filter in filters"
                        :key="filter.id"
                        type="button"
                        @click="selectFilter(filter.id)"
                        :aria-pressed="activeFilter === filter.id"
                        :class="[
                            'min-h-[38px] whitespace-nowrap cursor-pointer rounded-xl px-3.5 py-1.5 font-mono text-xs border transition-[border-color,color,box-shadow] duration-150',
                            activeFilter === filter.id
                                ? 'bg-brand-y text-black font-semibold border-brand-y shadow-[0_0_20px_-4px_rgba(114,135,253,0.45)]'
                                : 'bg-white/[0.13] backdrop-blur-xl border-white/[0.16] text-white/90 hover:border-white/35 hover:text-white',
                        ]"
                    >
                        {{ filter.label }}
                    </button>
                </div>
            </div>

            <div ref="gridRef" class="space-y-6 sm:space-y-8">
                <a
                    v-for="project in filteredProjects"
                    :key="project.title"
                    :href="project.link"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="archive-card glass-panel glass-interactive group grid grid-cols-1 md:grid-cols-12 overflow-hidden rounded-2xl"
                >
                    <div class="md:col-span-5 relative overflow-hidden bg-base-x/80 aspect-[16/10] md:aspect-auto">
                        <img
                            class="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                            :src="thumbs[project.thumbnail]"
                            :alt="project.title"
                            loading="lazy"
                        />
                        <div
                            class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06070d]/45 via-transparent to-transparent"
                            aria-hidden="true"
                        />
                    </div>

                    <div class="md:col-span-7 flex flex-col justify-between gap-4 p-6 sm:p-8">
                        <div class="space-y-3">
                            <div class="flex items-center justify-between gap-3 font-mono text-xs text-ink-muted">
                                <span>{{ project.startDate }} - {{ project.endDate }}</span>
                                <span class="text-brand-y group-hover:translate-x-0.5 transition-transform" aria-hidden="true">
                                    Visit ↗
                                </span>
                            </div>

                            <h2 class="font-sans text-2xl sm:text-3xl font-semibold text-ink group-hover:text-brand-x transition-colors leading-snug">
                                {{ project.title }}
                            </h2>

                            <p class="text-sm sm:text-base text-ink-muted leading-relaxed">
                                {{ project.summary }}
                            </p>
                        </div>

                        <ul class="flex flex-wrap gap-2 pt-2">
                            <li
                                v-for="(tag, idx) in project.tags"
                                :key="idx"
                                class="glass-pill rounded-md px-2.5 py-1 font-mono text-xs text-brand-x"
                            >
                                {{ tag }}
                            </li>
                        </ul>
                    </div>
                </a>
            </div>
        </div>
    </Section>
</template>
