<script setup>
defineProps({
    contained: Boolean,
    compact: Boolean,
});
</script>

<template>
    <div class="border-b arch-grid-line print:border-b-0">
        <section
            :class="[
                'mx-auto',
                compact ? 'py-4 sm:py-6 md:py-8' : 'py-14 sm:py-20 md:py-24',
                contained ? 'max-w-[1360px] px-5 sm:px-8 lg:px-12' : '',
                $attrs.class,
            ]"
        >
            <slot />
        </section>
    </div>
</template>
