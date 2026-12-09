import type { RouteRecordRaw } from 'vue-router';
import { Odometer } from '@element-plus/icons-vue';
import { Layout } from '../constant';

/**
 * 将组件渲染嵌套到Layout的router-view
 * 页面是children里的component
 */
const dashboardRouter: RouteRecordRaw = {
    path: '/dashboard', // 菜单项
    component: Layout, // 外层套布局
    meta: {
        title: 'menu.dashboard', // i18nkey
        icon: Odometer, // 图标组件
        sort: 1, // 用于侧边栏组件排序
    },
    children: [
        {
            // 当/dashboard匹配成功
            // 下面的component组件将被渲染到Layout的<router-view>内部
            path: '', // 空字符串=访问/dashboard时直接显示这个子页面
            name: 'Dashboard', // 路由命名，跳转可用{ name: 'Dashboard' }
            component: () => import('@/view/placeholder/Index.vue'),
            meta: { requiresAuth: true }, // 需要登录才能看
        },
    ],
};

export default dashboardRouter;
