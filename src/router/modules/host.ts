import type { RouteRecordRaw } from 'vue-router';
import { Monitor } from '@element-plus/icons-vue';
import { Layout } from '../constant';

/**
 * children有多个，菜单配置渲染成el-sub-menu
 * 侧边栏的递归组件根据children.length判断
 * children数量>1,渲染成el-sub-menu下拉列表
 * children数量<=1,渲染成el-menu-item普通项
 */
const hostRouter: RouteRecordRaw = {
    path: '/host',
    component: Layout,
    meta: {
        title: 'menu.host',
        icon: Monitor,
        sort: 2,
    },
    children: [
        {
            path: '/host/overview',
            name: 'HostOverview',
            component: () => import('@/view/placeholder/Index.vue'),
            meta: {
                title: 'menu.hostOverview',
                requiresAuth: true,
            },
        },
        {
            path: '/host/file',
            name: 'HostFile',
            component: () => import('@/view/placeholder/Index.vue'),
            meta: {
                // i18n菜单名称
                title: 'menu.hostFile',
                requiresAuth: true,
            },
        },
    ],
};

export default hostRouter;
