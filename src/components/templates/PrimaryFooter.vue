<script setup>
import { inject } from 'vue';
import { RouterLink } from 'vue-router';
import SocialLink from '../atoms/SocialLink.vue';

const currentYear = new Date().getFullYear();
const iconList = inject('icons');
const route = inject('route');
</script>

<template>
    <footer
        :class="{
            'relative z-20 mt-8 border-t border-white/[0.06]': true,
            'print:hidden': ['/resume', '/bio'].includes(route.path),
        }"
    >
        <div
            v-if="route.path !== '/contact'"
            class="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16"
        >
            <div class="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div class="space-y-3 max-w-xl">
                    <h2 class="text-2xl sm:text-3xl font-semibold text-brand-x">
                        Connect
                    </h2>
                    <p class="text-ink-muted text-sm sm:text-base leading-relaxed">
                        Always glad to talk front-end engineering, creative tooling, or share notes on building for the web.
                    </p>
                    <ul class="flex flex-wrap gap-x-6 gap-y-2 pt-1">
                        <li>
                            <SocialLink
                                textHighlight="shakilnwz@gmail.com"
                                href="mailto:shakilnwz@gmail.com"
                                :svgd="iconList.email"
                                ariaLabel="Email shakilnwz@gmail.com"
                            />
                        </li>
                        <li>
                            <SocialLink
                                textHighlight="Discord"
                                href="https://discord.com/channels/@me/shakilnwz"
                                :svgd="iconList.discord"
                                ariaLabel="Find me on Discord"
                            />
                        </li>
                    </ul>
                </div>

                <div class="flex flex-wrap items-center gap-3">
                    <SocialLink
                        icon
                        href="https://www.linkedin.com/in/shakilnwz/"
                        :svgd="iconList.linkedin"
                        ariaLabel="Connect on LinkedIn"
                    />
                    <SocialLink
                        icon
                        href="https://github.com/shakilnwz"
                        :svgd="iconList.github"
                        ariaLabel="View GitHub profile"
                    />
                    <SocialLink
                        icon
                        href="https://x.com/shakilnwz"
                        :svgd="iconList.twitter"
                        ariaLabel="Find me on X"
                    />
                    <RouterLink
                        to="/contact"
                        class="glass-pill rounded-xl px-4 py-2.5 text-sm font-medium text-brand-x hover:border-brand-y/60 transition-colors"
                    >
                        Send a note
                    </RouterLink>
                </div>
            </div>
        </div>

        <div class="border-t border-white/[0.06]">
            <div class="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs font-mono text-ink-muted">
                <p>&copy; {{ currentYear }} Shakil Nawaz</p>
                <p>Dhaka, Bangladesh</p>
            </div>
        </div>
    </footer>
</template>
