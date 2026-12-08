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

const route = useRoute();
const router = useRouter();
const appStore = useAppStore();

const activeMenu = computed(() => route.path);
const { isCollapse } = storeToRefs(appStore);

const toggleCollapse = () => appStore.toggleCollapse();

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
            <span class="aside-logo-title">集群运维平台</span>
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
                <el-tooltip :disabled="!isCollapse" content="仪表盘" placement="right">
                    <el-menu-item index="/dashboard">
                        <el-icon><Odometer /></el-icon>
                        <span>仪表盘</span>
                    </el-menu-item>
                </el-tooltip>

                <!-- <el-tooltip :disabled="!isCollapse" content="节点管理" placement="right">
                    <el-menu-item index="/host">
                        <el-icon><Monitor /></el-icon>
                        <span>节点管理</span>
                    </el-menu-item>
                </el-tooltip> -->

                <el-sub-menu index="/host">
                    <template #title>
                        <el-icon><Monitor /></el-icon>
                        <span>节点管理</span>
                    </template>
                    <el-menu-item index="/host/overview">节点概览</el-menu-item>
                    <el-menu-item index="/host/file">文件管理</el-menu-item>
                </el-sub-menu>

                <el-sub-menu index="/cluster">
                    <template #title>
                        <el-icon><Connection /></el-icon>
                        <span>集群管理</span>
                    </template>
                    <el-menu-item index="/cluster/overview">集群概览</el-menu-item>
                    <el-menu-item index="/cluster/node">节点列表</el-menu-item>
                </el-sub-menu>

                <el-tooltip :disabled="!isCollapse" content="容器管理" placement="right">
                    <el-menu-item index="/container">
                        <el-icon><Box /></el-icon>
                        <span>容器管理</span>
                    </el-menu-item>
                </el-tooltip>

                <el-tooltip :disabled="!isCollapse" content="监控告警" placement="right">
                    <el-menu-item index="/monitor">
                        <el-icon><DataLine /></el-icon>
                        <span>监控告警</span>
                    </el-menu-item>
                </el-tooltip>

                <el-tooltip :disabled="!isCollapse" content="操作日志" placement="right">
                    <el-menu-item index="/log">
                        <el-icon><Document /></el-icon>
                        <span>操作日志</span>
                    </el-menu-item>
                </el-tooltip>

                <el-tooltip :disabled="!isCollapse" content="系统设置" placement="right">
                    <el-menu-item index="/setting">
                        <el-icon><Setting /></el-icon>
                        <span>系统设置</span>
                    </el-menu-item>
                </el-tooltip>

                <!-- 退出登录：参考 1Panel，index 空串 + 点击内部元素触发，避免 router 跳转 -->
                <el-tooltip :disabled="!isCollapse" content="退出登录" placement="right">
                    <el-menu-item index="">
                        <el-icon @click="logout"><SwitchButton /></el-icon>
                        <span @click="logout">退出登录</span>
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
