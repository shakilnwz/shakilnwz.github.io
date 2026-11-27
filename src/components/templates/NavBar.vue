<script setup>
import { ref, computed, inject, onMounted, onUnmounted } from 'vue';
import { RouterLink } from 'vue-router';
import NavLink from '../atoms/NavLink.vue';
import StageSlot from '../three/StageSlot.vue';
import { gsap, ScrollTrigger } from '../../plugins/gsap';
import { useThreeStage } from '../../composables/useThreeStage';

const route = inject('route');
const iconList = inject('icons');
const { logoEmerge } = useThreeStage();

const isPill = ref(false);
const isPrintHidden = computed(() => ['/resume', '/bio'].includes(route.path));

// Smoothly morph flat 2D header emblem (1 -> 0) into 3D logo during launch, then restore subtle pill icon once settled
const emblemMorphStyle = computed(() => {
    const e = logoEmerge.value;
    const handoff = Math.min(Math.max(e / 0.22, 0), 1);
    const settledIcon = Math.min(Math.max((e - 0.68) / 0.32, 0), 1) * 0.85;
    const rotY = handoff * -24;
    const scale = 1 - handoff * 0.12;
    return {
        opacity: Math.max(1 - handoff, settledIcon),
        transform: `perspective(320px) rotateY(${rotY}deg) scale(${scale})`,
    };
});

let scrollCtx = null;

onMounted(() => {
    scrollCtx = gsap.context(() => {
        ScrollTrigger.create({
            start: 0,
            end: 'max',
            onUpdate: (self) => {
                isPill.value = self.scroll() > 40;
            },
        });
    });
});

onUnmounted(() => {
    scrollCtx?.revert();
});
</script>

<template>
    <header
        :class="[
            'fixed inset-x-0 top-0 z-50 px-2.5 sm:px-6 transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none',
            isPill ? 'pt-3 sm:pt-3.5' : 'pt-4 sm:pt-5',
            { 'print:hidden': isPrintHidden },
        ]"
    >
        <!-- Single always-sticky header that morphs from open top bar into whiter-blurred Dynamic Island pill -->
        <div
            data-morph-header
            :class="[
                'pointer-events-auto mx-auto w-full rounded-full flex items-center justify-between gap-1.5 sm:gap-4',
                'transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-colors',
                isPill
                    ? 'max-w-[600px] px-2.5 sm:px-4 py-1.5 sm:py-2 bg-white/[0.16] backdrop-blur-2xl backdrop-saturate-150 border border-white/[0.2] shadow-[0_8px_28px_rgba(0,0,0,0.45)]'
                    : 'max-w-[1360px] px-2 sm:px-6 py-1.5 bg-transparent border border-transparent',
            ]"
        >
            <RouterLink
                to="/"
                aria-label="Shakil Nawaz Home"
                class="inline-flex items-center gap-2 text-white hover:text-brand-y transition-colors shrink-0 pl-0.5"
            >
                <StageSlot name="header-logo" class="relative inline-flex items-center justify-center">
                    <span
                        class="inline-flex items-center justify-center transition-none"
                        :style="emblemMorphStyle"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            :class="isPill ? 'h-4 sm:h-4.5 w-auto transition-all duration-300' : 'h-4.5 sm:h-6 w-auto transition-all duration-300'"
                            viewBox="0 0 45 40"
                            aria-hidden="true"
                        >
                            <g fill-rule="evenodd">
                                <path
                                    fill="#0E2F73"
                                    stroke="#4571d6"
                                    stroke-width="0.7"
                                    d="M0 0h16.548L45 18.912 28.216 40H15.782l15.32-18.854L0 0Z"
                                />
                                <path
                                    fill="#7287FD"
                                    d="M22.979 0h10.486L10.789 40H0L22.979 0Z"
                                />
                            </g>
                        </svg>
                    </span>
                </StageSlot>
                <span
                    :class="[
                        'hidden md:inline-block overflow-hidden whitespace-nowrap font-sans text-sm font-semibold tracking-tight text-white transition-all duration-300',
                        isPill ? 'max-w-0 opacity-0' : 'max-w-[100px] opacity-100',
                    ]"
                >
                    shakilnwz
                </span>
            </RouterLink>

            <nav aria-label="Primary">
                <ul class="flex items-center gap-0.5 sm:gap-1">
                    <li>
                        <NavLink href="/projects" text="Projects" :compact="isPill" />
                    </li>
                    <li>
                        <NavLink href="/about" text="About" :compact="isPill" />
                    </li>
                    <li>
                        <NavLink href="/articles" text="Articles" :compact="isPill" />
                    </li>
                    <li>
                        <NavLink href="/contact" text="Contact" :compact="isPill" />
                    </li>
                </ul>
            </nav>

            <div class="flex items-center gap-1.5 shrink-0">
                <RouterLink
                    to="/resume"
                    :class="[
                        'rounded-full font-mono text-white transition-colors whitespace-nowrap',
                        isPill
                            ? 'bg-white/[0.2] px-2 sm:px-3 py-1 text-[11px] hover:bg-white hover:text-black'
                            : 'bg-white/[0.14] backdrop-blur-xl border border-white/[0.16] px-2 sm:px-3.5 py-1 sm:py-1.5 text-[11px] sm:text-xs hover:bg-white hover:text-black',
                    ]"
                >
                    Résumé
                </RouterLink>

                <a
                    :class="[
                        'hidden sm:inline-flex items-center justify-center rounded-full text-ink-muted hover:text-white hover:bg-white/[0.12] transition-all duration-300 overflow-hidden',
                        isPill ? 'h-0 w-0 opacity-0 pointer-events-none' : 'h-8 w-8 opacity-100',
                    ]"
                    href="https://github.com/shakilnwz"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    :tabindex="isPill ? -1 : 0"
                >
                    <svg
                        class="h-4 w-4 fill-current shrink-0"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                    >
                        <path
                            fill-rule="evenodd"
                            :d="iconList.github"
                            clip-rule="evenodd"
                        />
                    </svg>
                </a>
            </div>
        </div>
    </header>
</template>
