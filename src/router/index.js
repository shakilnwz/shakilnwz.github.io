import { createWebHistory, createRouter } from 'vue-router';
import HomeView from '../pages/home/IndexView.vue';

const routes = [
    {
        path: '/',
        children: [
            {
                path: '',
                component: HomeView,
                meta: { title: 'Shakil Nawaz' },
            },
            {
                path: '/about',
                children: [
                    {
                        path: '',
                        component: () => import('../pages/about/IndexView.vue'),
                        meta: { title: 'About | Shakil Nawaz' },
                    },
                    {
                        path: '/resume',
                        component: () => import('../pages/about/ResumeView.vue'),
                        meta: { title: 'Résumé | Shakil Nawaz' },
                    },
                    {
                        path: '/bio',
                        name: 'bio',
                        component: () => import('../pages/about/BioDataView.vue'),
                        meta: { title: 'Bio-Data | Shakil Nawaz' },
                    },
                ],
            },
            {
                path: '/articles',
                component: () => import('../pages/articles/IndexView.vue'),
                meta: { title: 'Articles | Shakil Nawaz' },
            },
            {
                path: '/contact',
                component: () => import('../pages/ContactView.vue'),
                meta: { title: 'Contact | Shakil Nawaz' },
            },
            {
                path: '/projects',
                component: () => import('../pages/ProjectView.vue'),
                meta: { title: 'Projects | Shakil Nawaz' },
            },
            {
                path: '/wppost',
                component: () => import('../pages/WPProjectsView.vue'),
                meta: { title: 'Dynamic Posts | Shakil Nawaz' },
            },
        ],
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

router.afterEach((to) => {
    const title = [...to.matched].reverse().find((r) => r.meta?.title)?.meta?.title;
    if (title) {
        document.title = title;
    }
});

export default router;
