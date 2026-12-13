import { Layout } from '../constant.ts';
import type { RouteRecordRaw } from 'vue-router';

const userRouter: RouteRecordRaw = {
    path: '/user',
    component: Layout,
    meta: {
        title: 'menu.user', // 菜单名
        icon: 'icon-yonghuguanli', // 菜单图标
        sort: 8, // 排最后
    },
    // 定义user子路由
    children: [
        {
            path: '/user/list',
            name: 'UserList',
            component: () => import('@/view/user/List.vue'),
            meta: { title: 'menu.userList', requiresAuth: true },
        },
        {
            path: '/user/add',
            name: 'UserAdd',
            component: () => import('@/view/user/Add.vue'),
            meta: { title: 'menu.userAdd', requiresAuth: true },
        },
    ],
};

export default userRouter;
