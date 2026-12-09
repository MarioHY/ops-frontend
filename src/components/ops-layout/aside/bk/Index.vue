<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useAppStore } from '@/store/modules/app';
import { CONFIG } from '@/config';
import {
    Odometer,
    Monitor,
    Connection,
    Box,
    DataLine,
    Document,
    Setting,
    SwitchButton,
    Fold,
    Expand,
    Grid,
} from '@element-plus/icons-vue';
import { useI18n } from 'vue-i18n';
const { t } = useI18n();

const route = useRoute();
const router = useRouter();
const appStore = useAppStore();

const activeMenu = computed(() => route.path);
const { isCollapse } = storeToRefs(appStore); // 获取pinia存储的是否折叠全局变量

const toggleCollapse = () => appStore.toggleCollapse(); // 获取修改折叠变量的全局函数

// 退出登录,清除token、回登录页
const logout = () => {
    window.localStorage.removeItem(CONFIG.TOKEN_NAME);
    router.replace('/login');
};
</script>

<template>
    <div class="aside" :class="{ 'is-collapse': isCollapse }">
        <div class="aside-logo">
            <!-- <span class="aside-logo-dot"></span> -->
            <el-icon v-show="isCollapse"><Grid /></el-icon>
            <span class="aside-logo-title">{{ t('app.title') }}</span>
        </div>

        <el-scrollbar class="aside-scroll">
            <el-menu
                :default-active="activeMenu"
                :router="true"
                :collapse="isCollapse"
                :collapse-transition="false"
                :unique-opened="true"
                class="aside-menu"
            >
                <el-tooltip :disabled="!isCollapse" :content="t('menu.dashboard')" placement="right">
                    <el-menu-item index="/dashboard">
                        <el-icon><Odometer /></el-icon>
                        <span>{{ t('menu.dashboard') }}</span>
                    </el-menu-item>
                </el-tooltip>

                <el-sub-menu index="/host">
                    <template #title>
                        <el-icon><Monitor /></el-icon>
                        <span>{{ t('menu.host') }}</span>
                    </template>
                    <el-menu-item index="/host/overview">{{ t('menu.hostOverview') }}</el-menu-item>
                    <el-menu-item index="/host/file">{{ t('menu.hostFile') }}</el-menu-item>
                </el-sub-menu>

                <el-sub-menu index="/cluster">
                    <template #title>
                        <el-icon><Connection /></el-icon>
                        <span>{{ t('menu.cluster') }}</span>
                    </template>
                    <el-menu-item index="/cluster/overview">{{ t('menu.clusterOverview') }}</el-menu-item>
                    <el-menu-item index="/cluster/node">{{ t('menu.clusterNode') }}</el-menu-item>
                </el-sub-menu>

                <el-tooltip :disabled="!isCollapse" :content="t('menu.container')" placement="right">
                    <el-menu-item index="/container">
                        <el-icon><Box /></el-icon>
                        <span>{{ t('menu.container') }}</span>
                    </el-menu-item>
                </el-tooltip>

                <el-tooltip :disabled="!isCollapse" :content="t('menu.monitor')" placement="right">
                    <el-menu-item index="/monitor">
                        <el-icon><DataLine /></el-icon>
                        <span>{{ t('menu.monitor') }}</span>
                    </el-menu-item>
                </el-tooltip>

                <el-tooltip :disabled="!isCollapse" :content="t('menu.log')" placement="right">
                    <el-menu-item index="/log">
                        <el-icon><Document /></el-icon>
                        <span>{{ t('menu.log') }}</span>
                    </el-menu-item>
                </el-tooltip>

                <el-tooltip :disabled="!isCollapse" :content="t('menu.setting')" placement="right">
                    <el-menu-item index="/setting">
                        <el-icon><Setting /></el-icon>
                        <span>{{ t('menu.setting') }}</span>
                    </el-menu-item>
                </el-tooltip>

                <el-tooltip :disabled="!isCollapse" :content="t('menu.logout')" placement="right">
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

                .el-icon {
                    margin: 0 !important;
                }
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
