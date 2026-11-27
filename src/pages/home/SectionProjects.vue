<script setup>
import { ref, inject, onMounted, onUnmounted } from 'vue';
import Section from '../../components/atoms/Section.vue';
import Button from '../../components/atoms/Button.vue';
import PostLink from '../../components/templates/PostLink.vue';
import { gsap } from '../../plugins/gsap';

import atroly from '../../assets/projects/atroly.webp';
import imaginesignage from '../../assets/projects/imaginesignage.webp';
import eliteabu from '../../assets/projects/eliteabu.webp';
import besomoy from '../../assets/projects/besomoy.webp';
import projects from '../../assets/projects.json';

const projectThumb = { atroly, besomoy, imaginesignage, eliteabu };
const iconList = inject('icons');
const gridRef = ref(null);

let ctx = null;

onMounted(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !gridRef.value) return;

    ctx = gsap.context(() => {
        gsap.from('.project-reveal', {
            y: 24,
            autoAlpha: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: {
                trigger: gridRef.value,
                start: 'top 94%',
                once: true,
            },
        });
    }, gridRef.value);
});

onUnmounted(() => {
    ctx?.revert();
});
</script>

<template>
    <Section contained class="relative">
        <div class="space-y-8 sm:space-y-12">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div class="space-y-2 max-w-xl">
                    <h2>Selected Projects</h2>
                    <p class="text-sm sm:text-base text-ink-muted leading-relaxed">
                        Shipped production interfaces, theme refactors, and interactive web builds.
                    </p>
                </div>

                <Button
                    secondary
                    href="/projects"
                    :svgd="iconList.projects"
                    text="All Projects"
                />
            </div>

            <div ref="gridRef" class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                <div
                    v-for="(project, index) in projects.slice(0, 4)"
                    :key="index"
                    class="project-reveal"
                >
                    <PostLink
                        type="project"
                        :title="project.title"
                        :link="project.link"
                        :thumbnail="projectThumb[project.thumbnail]"
                        :date="project.endDate"
                        :summary="project.summary"
                        :tags="project.tags"
                    />
                </div>
            </div>
        </div>
    </Section>
</template>
