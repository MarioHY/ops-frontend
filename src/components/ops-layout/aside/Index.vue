<script setup lang="ts">
import { computed } from 'vue';
// 只读路由信息、路由实例
import { useRoute, useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useI18n } from 'vue-i18n';
import { useAppStore } from '@/store/modules/app';
import { useMenuStore } from '@/store/modules/menu';
import { CONFIG } from '@/config';
import SidebarItem from './components/SidebarItem.vue';
import { SwitchButton, Fold, Expand, Grid } from '@element-plus/icons-vue';
import storage from '@/utils/storage';

const { t } = useI18n(); // 翻译函数
const route = useRoute(); //路由信息
const router = useRouter(); //路由操作
const appStore = useAppStore(); // 包含侧边栏折叠状态
const menuStore = useMenuStore(); // 包含侧边栏菜单路由信息

const activeMenu = computed(() => route.path); // 当前高亮菜单为当前路由路径
const { isCollapse } = storeToRefs(appStore); //取出折叠状态
const { menus } = storeToRefs(menuStore); // 取出侧边栏菜单信息

// 获取对应切换折叠状态函数
const toggleCollapse = () => appStore.toggleCollapse();
// 退出
const logout = () => {
    // window.localStorage.removeItem(CONFIG.TOKEN_NAME);
    storage.remove(CONFIG.TOKEN_NAME);
    router.replace('/login');
};
</script>

<template>
    <!-- 如果折叠状态为true，class类别为is-collapse -->
    <div class="aside" :class="{ 'is-collapse': isCollapse }">
        <div class="aside-logo">
            <!-- 项目标题图标 -->
            <el-icon v-show="isCollapse"><Grid /></el-icon>
            <!-- 标题 -->
            <span class="aside-logo-title">{{ t('app.title') }}</span>
        </div>

        <!-- 菜单区域 -->
        <el-scrollbar class="aside-scroll">
            <!--
            高亮路由区域
            点菜单项时，用它的index当路由路径自动跳转
            折叠模式
            关掉el-menu内部折叠动画
            同时只展开一个子菜单
            -->
            <el-menu
                :default-active="activeMenu"
                :router="true"
                :collapse="isCollapse"
                :collapse-transition="false"
                :unique-opened="true"
                class="aside-menu"
            >
                <!-- 遍历侧边栏路由菜单生成侧边栏 -->
                <SidebarItem :menu-list="menus" />

                <!-- 退出登录 -->
                <el-tooltip :disabled="!isCollapse" :content="t('menu.logout')" placement="right">
                    <!-- index为空避免触发路由跳转 -->
                    <el-menu-item index="">
                        <el-icon @click="logout"><SwitchButton /></el-icon>
                        <span @click="logout">{{ t('menu.logout') }}</span>
                    </el-menu-item>
                </el-tooltip>
            </el-menu>
        </el-scrollbar>

        <!-- 折叠按钮 -->
        <div class="aside-collapse" @click="toggleCollapse">
            <el-icon :size="18">
                <Expand v-if="isCollapse" />
                <Fold v-else />
            </el-icon>
        </div>
    </div>
</template>

<style scoped lang="scss">
.aside {
    display: flex;
    flex-direction: column;
    width: 200px;
    height: 100%;
    background: #ffffff;
    transition: width 0.3s ease;

    &.is-collapse {
        width: 64px;
    }

    .aside-logo {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        height: 60px;
        border-bottom: 1px solid rgba(0, 0, 0, 0.04);
        transition: gap 0.3s ease;

        .aside-logo-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #3b82f6;
            flex-shrink: 0;
        }

        .aside-logo-title {
            font-size: 16px;
            font-weight: 600;
            color: #1f2937;
            white-space: nowrap;
            overflow: hidden;
            max-width: 160px;
            opacity: 1;
            transition:
                max-width 0.3s ease,
                opacity 0.2s ease;
        }
    }

    .aside-scroll {
        flex: 1;
    }

    .aside-menu {
        border-right: none;

        :deep(.el-menu-item),
        :deep(.el-sub-menu__title) {
            height: 46px;
            margin: 4px 8px;
            border-radius: 8px;
        }

        :deep(.el-menu-item:hover) {
            background: #f5f7fa;
        }

        :deep(.el-menu-item.is-active) {
            background: rgba(59, 130, 246, 0.08);
            color: #3b82f6;
        }

        :deep(.el-sub-menu .el-menu-item) {
            padding-left: 50px !important;
        }
    }

    // 折叠态：logo 文字收窄淡出 + 图标居中
    &.is-collapse {
        .aside-logo {
            gap: 0;
        }

        .aside-logo-title {
            max-width: 0;
            opacity: 0;
        }

        .aside-menu {
            :deep(.el-menu-item),
            :deep(.el-sub-menu__title) {
                justify-content: center;
                padding: 0 !important;

                // .el-icon {
                //     margin: 0 !important;
                // }
            }
        }
    }

    .aside-collapse {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 48px;
        cursor: pointer;
        color: #858585;
        border-top: 1px solid rgba(0, 0, 0, 0.04);
        transition: color 0.2s;

        &:hover {
            color: #3b82f6;
        }
    }
}
</style>
