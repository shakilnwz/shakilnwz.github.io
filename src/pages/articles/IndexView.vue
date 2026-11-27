<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import Section from '../../components/atoms/Section.vue';
import PostLink from '../../components/templates/PostLink.vue';
import denovite from '../../assets/articles/deno-vite.webp';
import articles from '../../assets/articles.json';
import { gsap } from '../../plugins/gsap';

const thumbs = { denovite };
const articlesRef = ref(null);
let ctx = null;

onMounted(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !articlesRef.value) return;

    ctx = gsap.context(() => {
        gsap.from('.article-page-reveal', {
            y: 22,
            autoAlpha: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
        });
    }, articlesRef.value);
});

onUnmounted(() => {
    ctx?.revert();
});
</script>

<template>
    <Section contained class="min-h-[65vh]">
        <div ref="articlesRef" class="space-y-8 sm:space-y-12">
            <div class="space-y-3 max-w-2xl">
                <h1 class="article-page-reveal font-sans text-4xl sm:text-5xl font-semibold tracking-tight text-ink">
                    Articles
                </h1>
                <p class="article-page-reveal text-sm sm:text-base text-ink-muted leading-relaxed">
                    Technical write-ups and experiments on front-end build tooling, styling, and JavaScript runtimes.
                </p>
            </div>

            <div class="space-y-6">
                <div
                    v-for="(article, index) in articles"
                    :key="index"
                    class="article-page-reveal"
                >
                    <PostLink
                        type="article"
                        :title="article.title"
                        :link="article.link"
                        :thumbnail="thumbs[article.thumbnail]"
                        :date="article.postdate"
                        :summary="article.summary"
                    />
                </div>
            </div>
        </div>
    </Section>
</template>
