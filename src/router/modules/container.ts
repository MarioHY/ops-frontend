import type { RouteRecordRaw } from 'vue-router';
import { Box } from '@element-plus/icons-vue';
import { Layout } from '../constant';

const containerRouter: RouteRecordRaw = {
    path: '/container',
    component: Layout,
    meta: { title: 'menu.container', icon: Box, sort: 4 },
    children: [
        {
            path: '',
            name: 'Container',
            component: () => import('@/view/placeholder/Index.vue'),
            meta: { requiresAuth: true },
        },
    ],
};

export default containerRouter;
