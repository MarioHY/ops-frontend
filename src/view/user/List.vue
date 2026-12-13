<script setup lang="ts">
import { ref } from 'vue';

// 假数据，后端接口好了以后替换成真实请求
const users = ref([
    { id: 1, username: 'admin', role: '管理员', createdAt: '2026-12-01' },
    { id: 2, username: 'myh', role: '运维', createdAt: '2026-12-05' },
]);
</script>

<template>
    <el-table :data="users" border style="width: 100%">
        <el-table-column prop="id" label="ID" width="60" />
        <el-table-column prop="username" label="用户名" />
        <el-table-column prop="role" label="角色" />
        <el-table-column prop="createdAt" label="创建时间" />
    </el-table>
</template>
