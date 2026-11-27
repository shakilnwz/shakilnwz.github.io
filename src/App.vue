<script setup>
import { provide, watch } from 'vue';
import { useRoute } from 'vue-router';
import icons from './assets/icons/icons.json';
import Layout from './layout/Layout.vue';
import { usePageTransition } from './composables/useGsapTransition';
import { useThreeStage } from './composables/useThreeStage';

const { beforeEnter, enter, leave } = usePageTransition();
const { transitionStageToRoute } = useThreeStage();
const route = useRoute();

provide('icons', icons);

watch(
    () => route.path,
    (newPath) => {
        transitionStageToRoute(newPath);
    }
);
</script>

<template>
    <Layout>
        <RouterView v-slot="{ Component }">
            <Transition
                mode="out-in"
                @before-enter="beforeEnter"
                @enter="enter"
                @leave="leave"
            >
                <component :is="Component" :key="route.path" />
            </Transition>
        </RouterView>
    </Layout>
</template>
