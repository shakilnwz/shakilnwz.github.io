<script setup>
defineProps({
    icon: Boolean,
    href: String,
    svgd: String,
    text: String,
    textHighlight: String,
    ariaLabel: String,
    ariaLebel: String,
});
</script>

<template>
    <a
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex min-h-[40px] w-fit items-center gap-2.5 text-sm text-ink-muted hover:text-white transition-colors group"
        :href="href"
        :aria-label="ariaLabel || ariaLebel || textHighlight || text"
    >
        <span
            v-if="svgd"
            class="glass-pill inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-brand-y group-hover:border-brand-y/70 group-hover:text-white transition-colors"
        >
            <svg
                class="h-4 w-4 fill-current"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                aria-hidden="true"
            >
                <path fill-rule="evenodd" :d="svgd" clip-rule="evenodd" />
            </svg>
        </span>

        <span v-if="!icon" class="leading-snug">
            <span v-if="text" class="mr-1.5 text-ink-muted">{{ text }}</span>
            <span v-if="textHighlight" class="text-white group-hover:text-brand-y font-medium transition-colors">
                {{ textHighlight }}
            </span>
        </span>
    </a>
</template>
