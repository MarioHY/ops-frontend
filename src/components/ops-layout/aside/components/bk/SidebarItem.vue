<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { storeToRefs } from 'pinia';
import type { RouteRecordRaw } from 'vue-router';
import { useAppStore } from '@/store/modules/app';

// 接收父组件传递的菜单列表参数,isNested是为了折叠侧边栏悬停折叠子项不提示
defineProps<{ menuList: RouteRecordRaw[]; isNested?: boolean }>();

const { t } = useI18n();
const appStore = useAppStore();
const { isCollapse } = storeToRefs(appStore); // 获取折叠状态
</script>

<template>
    <template v-for="item in menuList" :key="item.path">
        <!--
          children.length > 1,多子项，渲染el-sub-menu列表菜单可展开
          children.length <= 1,渲染el-menu-item渲染单选项
        -->
        <el-sub-menu v-if="item.children && item.children.length > 1" :index="item.path">
            <template #title>
                <el-icon v-if="item.meta?.icon">
                    <component :is="item.meta.icon" />
                </el-icon>
                <span>{{ t(item.meta?.title as string) }}</span>
            </template>
            <!-- 递归渲染子项,同时打上isNested标记 -->
            <SidebarItem :menu-list="item.children"  is-nested/>
        </el-sub-menu>

        <!--
          单子项/无子项：都渲染成普通菜单项。
          注意index用item.path（父级路径），不是 children[0].path。
          因为单级菜单的 children[0].path 是空字符串 ''，
          点菜单要跳的是父级路径（如 /dashboard），vue-router 会自动匹配到空 path 的子页面。
        -->
        <el-tooltip v-else :disabled="!isCollapse" :content="t(item.meta?.title as string)" placement="right">
            <el-menu-item :index="item.path">
                <el-icon v-if="item.meta?.icon">
                    <component :is="item.meta.icon" />
                </el-icon>
                <span>{{ t(item.meta?.title as string) }}</span>
            </el-menu-item>
        </el-tooltip>
    </template>
</template>
