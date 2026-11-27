<script setup>
defineProps({
    iconSrc: String,
    iconAlt: String,
    date: String,
    title: String,
    summary: String,
});
</script>

<template>
    <div class="skill-row relative flex items-start gap-4 sm:gap-6">
        <!-- Milestone Node -->
        <div class="relative z-10 flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center">
            <div class="timeline-dot glass-panel-strong flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl">
                <img
                    class="timeline-icon h-6 w-6 sm:h-7 sm:w-7 object-contain"
                    :src="iconSrc"
                    :alt="iconAlt"
                    loading="lazy"
                />
            </div>
        </div>

        <!-- Skill Glass Card -->
        <div class="timeline-card glass-panel glass-interactive flex-1 rounded-2xl p-4 sm:p-5 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <h3 class="timeline-title font-sans text-base sm:text-lg font-semibold text-ink">
                    {{ title }}
                </h3>
                <span class="timeline-date glass-pill rounded-md px-2.5 py-0.5 font-mono text-[11px] text-brand-x">
                    {{ date }}
                </span>
            </div>

            <div class="timeline-divider h-px w-full bg-gradient-to-r from-brand-y/40 via-brand-x/15 to-transparent origin-left" />

            <p class="timeline-summary text-sm text-ink-muted leading-relaxed">
                {{ summary }}
            </p>
        </div>
    </div>
</template>
