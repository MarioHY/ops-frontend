import 'vue-router';
import type { Component } from 'vue';

/**
 * 给路由的vue-router的meta空对象补上字段，目的是为了添加侧边栏路由时配置信息
 * 这里用模块声明合并给RouteMeta接口补上字段
 */
declare module 'vue-router' {
    interface RouteMeta {
        title?: string; // 菜单标题，存i18n的key,如'menu.host'
        // icon?: Component;
        icon?: Component | string; //菜单图标,存Element Plus图标组件本身或者其他svg、png
        sort?: number; // 排序权重，数字越小越靠前
        hidden?: boolean; // 这个路由是否在菜单里显示,如果为false，则不会被渲染到侧边菜单栏
        requiresAuth?: boolean; // 访问需要是否需要登录，用于路由守卫判断，便于制定那个路由需要权限才能访问
        keepAlive?: boolean; // 是否缓存，暂时占位
    }
}
