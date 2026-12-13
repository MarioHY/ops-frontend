<script setup lang="ts">
import { computed } from 'vue';
import type { Component } from 'vue';

const props = defineProps<{ icon?: Component | string }>();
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

// 根据 icon 的类型判断该用哪种方式渲染
const iconType = computed<'none' | 'component' | 'iconfont' | 'image'>(() => {
    if (!props.icon) return 'none';
    if (typeof props.icon !== 'string') return 'component'; // Element Plus 图标组件
    if (props.icon.startsWith('icon-')) return 'iconfont'; // 阿里 iconfont 的 symbol 名
    return 'image'; // 其余字符串当图片路径
});

const iconString = computed(() => (typeof props.icon === 'string' ? props.icon : undefined));
</script>

<template>
    <!--
    三种图标统一包在el-icon里：
    - 展开：Element Plus 自动给 el-icon 加 margin-right
    - 折叠：Element Plus 自动清零 el-icon 的 margin
    - 完全复用Element Plus，不覆盖样式
    -->
    <el-icon v-if="iconType !== 'none'" class="menu-icon">
        <!-- Element Plus图标 -->
        <component v-if="iconType === 'component'" :is="icon" />
        <!-- 阿里iconfont -->
        <svg v-else-if="iconType === 'iconfont'" aria-hidden="true">
            <use :href="`#${icon}`" />
        </svg>
        <!-- PNG图片 -->
        <img v-else-if="iconType === 'image'" :src="iconString" alt="" />
    </el-icon>
</template>

<style scoped>
/* 让svg/img撑满el-icon(1em)，大小跟随el-icon的font-size，三种图标一致 */
.menu-icon {
    svg,
    img {
        width: 1em;
        height: 1em;
        vertical-align: middle;
    }
    /* iconfont的svg继承文字颜色 */
    svg {
        fill: currentColor;
    }
}
</style>
