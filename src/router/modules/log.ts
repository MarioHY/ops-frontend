import type { RouteRecordRaw } from 'vue-router';
import { Document } from '@element-plus/icons-vue';
import { Layout } from '../constant';

const logRouter: RouteRecordRaw = {
    path: '/log',
    component: Layout,
    meta: { title: 'menu.log', icon: Document, sort: 6 },
    children: [
        {
            path: '',
            name: 'Log',
            component: () => import('@/view/placeholder/Index.vue'),
            meta: { requiresAuth: true },
        },
    ],
};

export default logRouter;
