<script setup>
import { ref, inject, onMounted, onUnmounted } from 'vue';
import Section from '../../components/atoms/Section.vue';
import Button from '../../components/atoms/Button.vue';
import PostLink from '../../components/templates/PostLink.vue';
import denovite from '../../assets/articles/deno-vite.webp';
import articles from '../../assets/articles.json';
import { gsap } from '../../plugins/gsap';

const thumbs = { denovite };
const iconList = inject('icons');
const articlesRef = ref(null);

let ctx = null;

onMounted(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !articlesRef.value) return;

    ctx = gsap.context(() => {
        gsap.from('.article-reveal', {
            y: 20,
            autoAlpha: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: {
                trigger: articlesRef.value,
                start: 'top 94%',
                once: true,
            },
        });
    }, articlesRef.value);
});

onUnmounted(() => {
    ctx?.revert();
});
</script>

<template>
    <Section contained class="relative">
        <div ref="articlesRef" class="space-y-8 sm:space-y-10">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div class="space-y-2 max-w-xl">
                    <h2>Writing</h2>
                    <p class="text-sm sm:text-base text-ink-muted leading-relaxed">
                        Notes on tooling experiments, front-end builds, and things learned along the way.
                    </p>
                </div>

                <Button
                    secondary
                    href="/articles"
                    :svgd="iconList.list"
                    text="All Articles"
                />
            </div>

            <div class="space-y-6">
                <div
                    v-for="(article, index) in articles.slice(0, 3)"
                    :key="index"
                    class="article-reveal"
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
