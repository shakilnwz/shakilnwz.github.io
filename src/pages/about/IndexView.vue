<script setup>
import { ref, inject, onMounted, onUnmounted } from 'vue';
import Section from '../../components/atoms/Section.vue';
import Button from '../../components/atoms/Button.vue';
import avatar from '../../assets/images/avatar-formal.webp';
import resumeContent from '../../assets/resumeContent.json';
import bioContent from '../../assets/biodataContent.json';
import { gsap } from '../../plugins/gsap';

const iconList = inject('icons');
const aboutRef = ref(null);
let ctx = null;

onMounted(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !aboutRef.value) return;

    ctx = gsap.context(() => {
        gsap.from('.about-reveal', {
            y: 22,
            autoAlpha: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
        });
    }, aboutRef.value);
});

onUnmounted(() => {
    ctx?.revert();
});
</script>

<template>
    <Section contained class="min-h-[72vh]">
        <div ref="aboutRef" class="space-y-10 sm:space-y-14">
            <!-- Header & Portrait Card -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div class="lg:col-span-4 about-reveal">
                    <div class="glass-panel-strong relative overflow-hidden rounded-2xl p-4">
                        <div class="relative aspect-square overflow-hidden rounded-xl bg-gradient-to-b from-brand-y/20 via-base-x to-base-y">
                            <img
                                :src="avatar"
                                alt="Shakil Nawaz"
                                class="h-full w-full object-contain object-bottom"
                            />
                        </div>
                        <div class="mt-4 flex items-center justify-between px-1 font-mono text-xs text-ink-muted">
                            <span>{{ bioContent.address.present }}</span>
                            <span class="text-brand-x">BSc Physics</span>
                        </div>
                    </div>
                </div>

                <div class="lg:col-span-8 space-y-5 about-reveal">
                    <div class="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-xs text-brand-x">
                        <span>About Me</span>
                    </div>

                    <h1 class="font-sans text-4xl sm:text-5xl font-semibold tracking-tight text-ink">
                        {{ bioContent.name }}
                    </h1>

                    <p class="text-base sm:text-lg text-brand-x/90 font-medium leading-relaxed max-w-2xl">
                        {{ bioContent.bio }}
                    </p>

                    <p class="text-sm sm:text-base text-ink-muted leading-relaxed max-w-2xl">
                        I started out in Physics and Quality Assurance, building data collection workflows and debugging real-world systems, before moving full-time into web engineering. Today I work on Vue.js interfaces, custom WordPress sites, and PHP/Laravel applications.
                    </p>

                    <div class="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
                        <Button
                            text="View Résumé"
                            href="/resume"
                            :svgd="iconList.pdf"
                        />
                        <Button
                            secondary
                            text="Bio-Data"
                            href="/bio"
                            :svgd="iconList.about"
                        />
                        <Button
                            secondary
                            text="Projects"
                            href="/projects"
                            :svgd="iconList.projects"
                        />
                    </div>
                </div>
            </div>

            <!-- Skills & Interests -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                <div class="about-reveal glass-panel rounded-2xl p-6 sm:p-7 space-y-4">
                    <h2 class="text-xl sm:text-2xl font-semibold text-brand-x">
                        Technical Stack
                    </h2>
                    <ul class="flex flex-wrap gap-2">
                        <li
                            v-for="(skill, idx) in resumeContent.skills"
                            :key="idx"
                            class="glass-pill rounded-lg px-3 py-1.5 font-mono text-xs text-ink"
                        >
                            {{ skill }}
                        </li>
                    </ul>
                </div>

                <div class="about-reveal glass-panel rounded-2xl p-6 sm:p-7 space-y-4">
                    <h2 class="text-xl sm:text-2xl font-semibold text-brand-x">
                        Beyond Work
                    </h2>
                    <ul class="flex flex-wrap gap-2">
                        <li
                            v-for="(interest, idx) in resumeContent.interests"
                            :key="idx"
                            class="rounded-lg border border-hairline bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-ink-muted"
                        >
                            {{ interest }}
                        </li>
                    </ul>
                </div>
            </div>

            <!-- Experience Snapshot -->
            <div class="about-reveal glass-panel rounded-2xl p-6 sm:p-8 space-y-6">
                <h2 class="text-xl sm:text-2xl font-semibold text-brand-x">
                    Experience
                </h2>

                <div class="divide-y divide-hairline">
                    <article
                        v-for="(item, idx) in resumeContent.workExp"
                        :key="idx"
                        class="py-5 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-4"
                    >
                        <div class="md:col-span-4 space-y-1">
                            <h3 class="font-sans text-base sm:text-lg font-semibold text-ink">
                                {{ item.jobtitle }}
                            </h3>
                            <p class="text-sm text-brand-x/90" v-html="item.company" />
                            <p class="font-mono text-xs text-ink-muted">
                                {{ item.startdate }} - {{ item.enddate }}
                            </p>
                        </div>
                        <ul class="md:col-span-8 space-y-1.5 list-disc pl-5 text-sm text-ink-muted leading-relaxed">
                            <li v-for="(task, tIdx) in item.achievements" :key="tIdx">
                                {{ task }}
                            </li>
                        </ul>
                    </article>
                </div>
            </div>
        </div>
    </Section>
</template>
