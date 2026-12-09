import type { RouteRecordRaw } from 'vue-router';
import { Connection } from '@element-plus/icons-vue';
import { Layout } from '../constant';

const clusterRouter: RouteRecordRaw = {
    path: '/cluster',
    component: Layout,
    meta: { title: 'menu.cluster', icon: Connection, sort: 3 },
    children: [
        {
            path: '/cluster/overview',
            name: 'ClusterOverview',
            component: () => import('@/view/placeholder/Index.vue'),
            meta: { title: 'menu.clusterOverview', requiresAuth: true },
        },
        {
            path: '/cluster/node',
            name: 'ClusterNode',
            component: () => import('@/view/placeholder/Index.vue'),
            meta: { title: 'menu.clusterNode', requiresAuth: true },
        },
    ],
};

export default clusterRouter;
