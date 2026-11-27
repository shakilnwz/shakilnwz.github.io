<script setup>
import placeholder from '../../assets/images/placeholder.webp';

defineProps({
    type: String,
    link: String,
    thumbnail: String,
    title: String,
    date: String,
    summary: String,
    tags: {
        type: Array,
        default: () => [],
    },
});
</script>

<template>
    <a
        target="_blank"
        rel="noopener noreferrer"
        :href="link"
        :class="[
            'glass-panel glass-interactive group flex overflow-hidden rounded-2xl',
            type === 'article'
                ? 'flex-col md:flex-row items-stretch'
                : 'flex-col h-full',
        ]"
    >
        <div
            :class="[
                'relative overflow-hidden bg-base-x/80 shrink-0',
                type === 'article'
                    ? 'md:w-72 lg:w-80 aspect-[16/10] md:aspect-auto'
                    : 'w-full aspect-[16/10]',
            ]"
        >
            <img
                class="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                :src="thumbnail ?? placeholder"
                :alt="title"
                loading="lazy"
            />
            <div
                class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06070d]/55 via-transparent to-transparent"
                aria-hidden="true"
            />
        </div>

        <div class="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
            <div class="space-y-2.5">
                <div class="flex items-start justify-between gap-3">
                    <span
                        v-if="date"
                        class="font-mono text-xs text-ink-muted"
                    >
                        {{ date }}
                    </span>
                    <span
                        class="font-mono text-xs text-brand-y opacity-75 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all"
                        aria-hidden="true"
                    >
                        ↗
                    </span>
                </div>

                <h3 class="font-sans text-lg sm:text-xl font-semibold text-ink group-hover:text-brand-x transition-colors leading-snug">
                    {{ title }}
                </h3>

                <p
                    v-if="summary"
                    class="text-sm text-ink-muted leading-relaxed line-clamp-3"
                >
                    {{ summary }}
                </p>
            </div>

            <ul v-if="tags.length" class="flex flex-wrap gap-1.5 pt-1">
                <li
                    v-for="(tag, idx) in tags.slice(0, 4)"
                    :key="idx"
                    class="rounded-md bg-white/[0.11] backdrop-blur-md px-2 py-0.5 font-mono text-[11px] text-zinc-100"
                >
                    {{ tag }}
                </li>
            </ul>
        </div>
    </a>
</template>
