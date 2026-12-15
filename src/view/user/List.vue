<script setup lang="ts">
import { ref } from 'vue';

// 假数据，后端接口好了以后替换成真实请求
const users = ref([
    { id: 1, username: 'admin', role: '管理员', createdAt: '2026-12-01' },
    { id: 2, username: 'myh', role: '运维', createdAt: '2026-12-05' },
    { id: 3, username: 'admin', role: '管理员', createdAt: '2026-12-01' },
    { id: 4, username: 'myh', role: '运维', createdAt: '2026-12-05' },
    { id: 5, username: 'admin', role: '管理员', createdAt: '2026-12-01' },
    { id: 6, username: 'myh', role: '运维', createdAt: '2026-12-05' },
    { id: 7, username: 'admin', role: '管理员', createdAt: '2026-12-01' },
    { id: 8, username: 'myh', role: '运维', createdAt: '2026-12-05' },
    { id: 9, username: 'admin', role: '管理员', createdAt: '2026-12-01' },
    { id: 10, username: 'myh', role: '运维', createdAt: '2026-12-05' },
]);
</script>

<template>
    <el-card style="max-width: 100%">
        <template #header>
            <div class="card-header">
                <span>用户列表</span>
                <el-button class="button" text>添加</el-button>
            </div>
        </template>
        <!-- <p v-for="o in 4" :key="o" class="text item">{{ 'List item ' + o }}</p> -->
        <el-table
            :data="users"
            :default-sort="{ prop: 'id', order: 'descending' }"
            border
            style="width: 100%"
            height="400"
        >
            <el-table-column prop="id" sortable label="ID" width="60" />
            <el-table-column prop="username" sortable label="用户名" />
            <el-table-column prop="role" label="角色" />
            <el-table-column prop="createdAt" label="创建时间" />
        </el-table>
        <!-- <template #footer>Footer content</template> -->
    </el-card>
</template>
