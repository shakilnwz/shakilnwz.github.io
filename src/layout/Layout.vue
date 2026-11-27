<script setup>
import { provide, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import NavBar from '../components/templates/NavBar.vue';
import PrimaryFooter from '../components/templates/PrimaryFooter.vue';
import ThreeStage from '../components/three/ThreeStage.vue';
import { gsap, ScrollSmoother } from '../plugins/gsap';

const route = useRoute();
provide('route', route);

let ctx = null;

onMounted(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    ctx = gsap.context(() => {
        ScrollSmoother.create({
            wrapper: '#smooth-wrapper',
            content: '#smooth-content',
            smooth: 0.75,
            effects: true,
            ignoreMobileResize: true,
        });

        gsap.to('[data-aura-orb-primary]', {
            yPercent: 20,
            xPercent: -10,
            ease: 'none',
            scrollTrigger: {
                trigger: '#smooth-content',
                start: 'top top',
                end: 'bottom bottom',
                scrub: 1.4,
            },
        });

        gsap.to('[data-aura-orb-secondary]', {
            yPercent: -22,
            xPercent: 12,
            ease: 'none',
            scrollTrigger: {
                trigger: '#smooth-content',
                start: 'top top',
                end: 'bottom bottom',
                scrub: 1.6,
            },
        });
    });
});

onUnmounted(() => {
    ctx?.revert();
});
</script>

<template>
    <div class="relative min-h-screen bg-black overflow-x-clip print:overflow-visible print:bg-white">
        <a href="#main-content" class="skip-link visually-hidden">Skip to content</a>

        <!-- Diffused atmospheric blur orbs over pure black for frosted glass refraction -->
        <div
            aria-hidden="true"
            class="pointer-events-none fixed inset-0 z-[1] overflow-hidden print:hidden"
        >
            <div
                data-aura-orb-primary
                class="absolute -top-36 right-[-6%] h-[560px] w-[560px] rounded-full opacity-75 blur-[150px]"
                style="
                    background: radial-gradient(
                        50% 50% at 50% 50%,
                        rgba(14, 47, 115, 0.42) 0%,
                        rgba(114, 135, 253, 0.14) 48%,
                        rgba(0, 0, 0, 0) 100%
                    );
                "
            />
            <div
                data-aura-orb-secondary
                class="absolute top-[42%] -left-40 h-[520px] w-[520px] rounded-full opacity-70 blur-[150px]"
                style="
                    background: radial-gradient(
                        50% 50% at 50% 50%,
                        rgba(114, 135, 253, 0.15) 0%,
                        rgba(14, 47, 115, 0.28) 52%,
                        rgba(0, 0, 0, 0) 100%
                    );
                "
            />
        </div>

        <ThreeStage />

        <NavBar />

        <div id="smooth-wrapper" class="relative z-10">
            <div id="smooth-content" class="relative">
                <main
                    id="main-content"
                    tabindex="-1"
                    class="pt-20 md:pt-24 focus:outline-none print:pt-0"
                >
                    <slot />
                </main>

                <PrimaryFooter />
            </div>
        </div>
    </div>
</template>
