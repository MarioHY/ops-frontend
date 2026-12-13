<script setup lang="ts">
import { computed } from 'vue';
import type { Component } from 'vue';

/*
使用示例：
element-plus:
import { Odometer } from '@element-plus/icons-vue';
meta: { title: 'menu.dashboard', icon: Odometer, sort: 1 }

阿里iconfont:
meta: { title: 'menu.host', icon: 'icon-host', sort: 2 }   // icon-host是iconfont.cn里定义的图标名

png图片:
import hostImg from '@/assets/images/host.png';   // Vite会把图片变成 URL 字符串
meta: { title: 'menu.host', icon: hostImg, sort: 2 }


*/

const props = defineProps<{ icon?: Component | string }>();

// 根据icon的类型判断该用哪种方式渲染
const iconType = computed<'none' | 'component' | 'iconfont' | 'image'>(() => {
    if (!props.icon) return 'none';
    if (typeof props.icon !== 'string') return 'component'; // Element Plus图标组件
    if (props.icon.startsWith('icon-')) return 'iconfont'; // 阿里iconfont的symbol名
    return 'image'; // 其余字符串当图片路径
});

// 分离出的icon，专门给mg的src用
const iconString = computed(() => (typeof props.icon === 'string' ? props.icon : undefined));
</script>

<template>
    <!-- Element Plus图标 -->
    <el-icon v-if="iconType === 'component'">
        <component :is="icon" />
    </el-icon>

    <!-- 阿里iconfont -->
    <svg v-else-if="iconType === 'iconfont'" class="menu-icon" aria-hidden="true">
        <use :href="`#${icon}`" />
    </svg>

    <!-- PNG图片 -->
    <img v-else-if="iconType === 'image'" :src="iconString" class="menu-icon" alt="" />
</template>

<style scoped>
.menu-icon {
    width: 1em;
    height: 1em;
    fill: currentColor;
    vertical-align: -0.15em;
}
</style>
