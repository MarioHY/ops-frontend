import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { RouteRecordRaw } from 'vue-router';
import { menuList } from '@/router';

//////////////////// 全局导出侧边栏菜单样式、名称信息 ////////
// 用于根据路由自动生成菜单
export const useMenuStore = defineStore('menu', () => {
    const menus = ref<RouteRecordRaw[]>(menuList);
    return { menus };
});
