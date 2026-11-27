<script setup>
import { ref, onMounted } from 'vue';
import Section from '../components/atoms/Section.vue';

const posts = ref([]);
const loading = ref(true);
const error = ref(null);
const url = import.meta.env.VITE_API_URL + 'posts?_embed';

const fetchPosts = async () => {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        posts.value = await response.json();
    } catch (err) {
        error.value = err.message;
    } finally {
        loading.value = false;
    }
};

onMounted(() => {
    fetchPosts();
});
</script>

<template>
    <Section contained class="min-h-[65vh]">
        <div class="space-y-8">
            <h1 class="font-sans text-4xl sm:text-5xl font-semibold tracking-tight text-ink">
                Dynamic Posts
            </h1>

            <p v-if="loading" class="text-sm font-mono text-ink-muted">
                Loading posts...
            </p>
            <p v-else-if="error" class="glass-panel rounded-xl p-4 text-sm text-red-400">
                Unable to load posts: {{ error }}
            </p>

            <div v-else class="space-y-6 sm:space-y-8">
                <a
                    v-for="(post, index) in posts"
                    :key="index"
                    :href="post.link"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="glass-panel glass-interactive group grid grid-cols-1 md:grid-cols-12 overflow-hidden rounded-2xl"
                >
                    <div class="md:col-span-5 overflow-hidden bg-base-x/80 aspect-[16/10] md:aspect-auto">
                        <img
                            class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                            :src="post._embedded?.['wp:featuredmedia']?.[0]?.source_url"
                            :alt="post.title.rendered"
                        />
                    </div>
                    <div class="md:col-span-7 space-y-3 p-6 sm:p-8">
                        <h2 class="font-sans text-2xl font-semibold text-ink group-hover:text-brand-x transition-colors" v-html="post.title.rendered" />
                        <p class="text-sm text-ink-muted leading-relaxed" v-html="post.excerpt.rendered" />
                    </div>
                </a>
            </div>
        </div>
    </Section>
</template>
