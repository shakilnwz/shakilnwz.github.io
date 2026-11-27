<script setup>
import { RouterLink } from 'vue-router';

defineProps({
    secondary: Boolean,
    href: String,
    svgd: String,
    text: String,
    type: {
        type: String,
        default: 'button',
    },
});
</script>

<template>
    <RouterLink
        v-if="href"
        :to="href"
        :class="[
            'inline-flex min-h-[44px] w-full sm:w-fit items-center justify-center gap-2.5 rounded-xl px-5 py-2.5 text-sm font-medium tracking-tight transition-colors duration-200',
            secondary
                ? 'bg-white/[0.055] backdrop-blur-md border border-white/[0.07] text-white hover:border-brand-y/45 hover:text-brand-y'
                : 'bg-brand-y text-black font-semibold hover:bg-white',
        ]"
    >
        <svg
            v-if="svgd"
            class="h-4 w-4 shrink-0 fill-current"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 16"
            aria-hidden="true"
        >
            <path fill-rule="evenodd" :d="svgd" clip-rule="evenodd" />
        </svg>
        <span>{{ text }}</span>
    </RouterLink>

    <button
        v-else
        :type="type"
        :class="[
            'inline-flex min-h-[44px] w-full sm:w-fit cursor-pointer items-center justify-center gap-2.5 rounded-xl px-5 py-2.5 text-sm font-medium tracking-tight transition-colors duration-200',
            secondary
                ? 'bg-white/[0.055] backdrop-blur-md border border-white/[0.07] text-white hover:border-brand-y/45 hover:text-brand-y'
                : 'bg-brand-y text-black font-semibold hover:bg-white',
        ]"
    >
        <svg
            v-if="svgd"
            class="h-4 w-4 shrink-0 fill-current"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 16"
            aria-hidden="true"
        >
            <path fill-rule="evenodd" :d="svgd" clip-rule="evenodd" />
        </svg>
        <span>{{ text }}</span>
    </button>
</template>
