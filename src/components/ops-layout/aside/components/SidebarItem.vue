<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { storeToRefs } from 'pinia';
import type { RouteRecordRaw } from 'vue-router'; // 路由类型
import { useAppStore } from '@/store/modules/app';
import MenuIcon from '@/components/icon/MenuIcon.vue';

// 声明父组件能传递的参数
defineProps<{
    menuList: RouteRecordRaw[];
    isNested?: boolean; //当前菜单是否在子菜单内部
}>();

const { t } = useI18n(); // 拿到翻译函数t
const appStore = useAppStore();
const { isCollapse } = storeToRefs(appStore); // 获取侧边栏折叠状态
</script>

<!--
递归渲染逻辑
function renderMenu(menuList, isNested = undefined) {
    for (const item of menuList) {
        if (item.children?.length > 1) {
            // 递归调用时，传isNested = true
            renderMenu(item.children, true);
        } else if (!isNested) {
            console.log(item.title, '包tooltip');   //顶层叶子
        } else {
            console.log(item.title, '不包tooltip'); //嵌套叶子
        }
    }
}
renderMenu(menus);   // 顶层调用，不传第二个参数


-->
<template>
    <!-- 路径作为唯一标识,遍历 -->
    <template v-for="item in menuList" :key="item.path">
        <!-- 当为可展开的子菜单时,2个以上子项才渲染成可展开的子菜单 -->
        <el-sub-menu v-if="item.children && item.children.length > 1" :index="item.path">
            <!-- 标题 -->
            <template #title>
                <!-- <el-icon v-if="item.meta?.icon"> -->
                <!-- :is动态渲染icon图标 -->
                <!-- <component :is="item.meta.icon" /> -->
                <!-- </el-icon> -->
                <MenuIcon v-if="item.meta?.icon" :icon="item.meta.icon" />

                <span>{{ t(item.meta?.title as string) }}</span>
            </template>
            <!-- 递归调用自己打上isNested标记 -->
            <SidebarItem :menu-list="item.children" is-nested />
        </el-sub-menu>

        <!-- 顶层子项,折叠成图标需要tooltip,气泡右弹 -->
        <el-tooltip
            v-else-if="!isNested"
            :disabled="!isCollapse"
            :content="t(item.meta?.title as string)"
            placement="right"
        >
            <el-menu-item :index="item.path">
                <!-- <el-icon v-if="item.meta?.icon"> -->
                <!-- <component :is="item.meta.icon" /> -->
                <!-- </el-icon> -->
                <MenuIcon v-if="item.meta?.icon" :icon="item.meta.icon" />

                <span>{{ t(item.meta?.title as string) }}</span>
            </el-menu-item>
        </el-tooltip>

        <!-- 在sub-menu内部的子项，也就是递归进来的菜单子项 -->
        <el-menu-item v-else :index="item.path">
            <!-- <el-icon v-if="item.meta?.icon"> -->
            <!-- <component :is="item.meta.icon" /> -->
            <!-- </el-icon> -->
            <MenuIcon v-if="item.meta?.icon" :icon="item.meta.icon" />

            <span>{{ t(item.meta?.title as string) }}</span>
        </el-menu-item>
    </template>
</template>
