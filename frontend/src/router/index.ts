import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
    {
        path: '/app/editor',
        name: 'Editor',
        component: () => import('../views/EditorView.vue'),
    },
    {
        path: '/app',
        name: 'Dashboard',
        component: () => import('../views/DashboardView.vue'),
    },
    {
        path: '/app/dashboard',
        redirect: '/app/',
    },
    {
        path: '/',
        redirect: '/app',
    },
    {
        path: '/app/ad/:id',
        name: 'AdDisplay',
        component: () => import('../views/AdDisplayView.vue'),
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router; 