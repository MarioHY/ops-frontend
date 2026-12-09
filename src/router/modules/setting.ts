import type { RouteRecordRaw } from 'vue-router';
import { Setting } from '@element-plus/icons-vue';
import { Layout } from '../constant';

const settingRouter: RouteRecordRaw = {
    path: '/setting',
    component: Layout,
    meta: { title: 'menu.setting', icon: Setting, sort: 7 },
    children: [
        {
            path: '',
            name: 'Setting',
            component: () => import('@/view/placeholder/Index.vue'),
            meta: { requiresAuth: true },
        },
    ],
};

export default settingRouter;
