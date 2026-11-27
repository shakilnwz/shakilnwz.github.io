<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import SectionHero from './SectionHero.vue';
import SectionProjects from './SectionProjects.vue';
import SectionJourney from './SectionJourney.vue';
import SectionArticles from './SectionArticles.vue';
import { gsap, ScrollTrigger } from '../../plugins/gsap';
import { useThreeStage } from '../../composables/useThreeStage';

const homeRef = ref(null);
const { whenStageReady } = useThreeStage();

let cancelReady = null;
let mm = null;

function createHeaderEmergeTrigger(routeState, startOffset, endOffset) {
    gsap.fromTo(
        routeState,
        { emerge: 0 },
        {
            emerge: 1,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: {
                trigger: homeRef.value,
                start: startOffset,
                end: endOffset,
                scrub: 0.3,
                invalidateOnRefresh: true,
            },
        }
    );
}

onMounted(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    cancelReady = whenStageReady(({ routeState, scrollState, ambientUniforms }) => {
        if (!homeRef.value) return;

        mm = gsap.matchMedia();

        mm.add('(min-width: 1024px)', () => {
            gsap.to(ambientUniforms.uScroll, {
                value: 0.85,
                ease: 'none',
                scrollTrigger: {
                    trigger: homeRef.value,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 1,
                },
            });

            // Start morphing header 2D emblem -> 3D structured sculpture right as page scrolls past top header
            createHeaderEmergeTrigger(routeState, 'top 4%', 'top -38%');

            gsap.to(scrollState, {
                blend: 1,
                ease: 'none',
                scrollTrigger: {
                    trigger: homeRef.value,
                    start: 'top -8%',
                    end: 'top -42%',
                    scrub: 0.35,
                },
            });

            const morphTl = gsap.timeline({
                scrollTrigger: {
                    trigger: homeRef.value,
                    start: 'top -14%',
                    end: 'bottom bottom',
                    scrub: 0.85,
                    invalidateOnRefresh: true,
                },
            });

            morphTl
                .to(scrollState, {
                    posX: -1.65,
                    posY: 0.08,
                    posZ: -1.1,
                    scaleOffset: -0.02,
                    rotOffsetY: 0.58,
                    scatter: 0.45,
                    solidOpacity: 0.56,
                    wireframeOpacity: 0.6,
                    particleOpacity: 0.92,
                    topology: 0.35,
                    harmonic: 0.65,
                    vector: 0,
                    frequency: 2.9,
                    amplitude: 0.042,
                    duration: 1,
                    ease: 'power2.inOut',
                })
                .to(scrollState, {
                    posX: -3.15,
                    posY: 0.04,
                    posZ: -1.15,
                    scaleOffset: -0.06,
                    rotOffsetY: 0.96,
                    scatter: 0.06,
                    solidOpacity: 0.62,
                    wireframeOpacity: 0.72,
                    particleOpacity: 0.72,
                    topology: 1,
                    harmonic: 0,
                    vector: 0,
                    frequency: 3.5,
                    amplitude: 0.036,
                    duration: 1,
                    ease: 'power2.inOut',
                })
                .to(scrollState, {
                    posX: -0.25,
                    posY: -0.05,
                    posZ: -1.25,
                    scaleOffset: -0.04,
                    rotOffsetY: -0.22,
                    scatter: 0,
                    solidOpacity: 0.66,
                    wireframeOpacity: 0.34,
                    particleOpacity: 0.52,
                    topology: 0.25,
                    harmonic: 0,
                    vector: 0.75,
                    frequency: 4.0,
                    amplitude: 0.034,
                    duration: 1,
                    ease: 'power2.inOut',
                });
        });

        mm.add('(max-width: 1023px)', () => {
            createHeaderEmergeTrigger(routeState, 'top 5%', 'top -36%');

            gsap.to(scrollState, {
                blend: 1,
                ease: 'none',
                scrollTrigger: {
                    trigger: homeRef.value,
                    start: 'top -6%',
                    end: 'top -36%',
                    scrub: 0.35,
                },
            });

            const mobileTl = gsap.timeline({
                scrollTrigger: {
                    trigger: homeRef.value,
                    start: 'top -12%',
                    end: 'bottom bottom',
                    scrub: 0.9,
                    invalidateOnRefresh: true,
                },
            });

            mobileTl
                .to(scrollState, {
                    posX: 0,
                    posY: -0.35,
                    posZ: -1.65,
                    scaleOffset: -0.04,
                    rotOffsetY: 0.5,
                    scatter: 0.35,
                    solidOpacity: 0.48,
                    wireframeOpacity: 0.45,
                    particleOpacity: 0.75,
                    harmonic: 0.7,
                    topology: 0.3,
                    duration: 1,
                })
                .to(scrollState, {
                    posX: 0,
                    posY: -0.45,
                    posZ: -1.75,
                    scaleOffset: -0.06,
                    rotOffsetY: -0.2,
                    scatter: 0.02,
                    solidOpacity: 0.54,
                    wireframeOpacity: 0.3,
                    particleOpacity: 0.48,
                    vector: 0.75,
                    harmonic: 0,
                    duration: 1,
                });
        });

        ScrollTrigger.refresh();
    });
});

onUnmounted(() => {
    cancelReady?.();
    mm?.revert();
});
</script>

<template>
    <div ref="homeRef">
        <SectionHero />
        <SectionProjects />
        <SectionJourney />
        <SectionArticles />
    </div>
</template>
