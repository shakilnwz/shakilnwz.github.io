<script setup>
import { RouterLink } from 'vue-router';

defineProps({
    href: String,
    text: String,
    mobile: Boolean,
    compact: Boolean,
});
</script>

<template>
    <RouterLink
        :to="href"
        activeClass="bg-white/[0.22] text-white"
        :class="[
            'flex items-center justify-center rounded-full transition-colors whitespace-nowrap',
            compact || mobile
                ? 'text-white/85 hover:text-white hover:bg-white/[0.14]'
                : 'text-ink-muted hover:text-white hover:bg-white/[0.08]',
            mobile
                ? 'px-2 py-1 text-[11px] font-medium'
                : compact
                  ? 'px-2 sm:px-3 py-1 text-[11px] sm:text-xs font-medium'
                  : 'px-2 sm:px-3.5 py-1 sm:py-1.5 text-[11px] sm:text-sm font-medium',
        ]"
    >
        <span>{{ text }}</span>
    </RouterLink>
</template>
