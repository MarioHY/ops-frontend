<script setup lang="ts">
// import { reactive, ref } from 'vue';
import { reactive } from 'vue';
// import type { FormInstance } from 'element-plus';

// const formRef = ref<FormInstance>();
const form = reactive({
    username: '',
    password: '',
    role: '',
});

const submit = () => {
    console.log('提交表单:', form);
    // 后端接口好了以后：调用 addUser API
};
</script>

<template>
    <el-form ref="formRef" :model="form" label-width="80px" style="max-width: 480px">
        <el-form-item label="用户名">
            <el-input v-model="form.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="密码">
            <el-input v-model="form.password" type="password" show-password placeholder="请输入密码" />
        </el-form-item>
        <el-form-item label="角色">
            <el-input v-model="form.role" placeholder="请输入角色" />
        </el-form-item>
        <el-form-item>
            <el-button type="primary" @click="submit">提交</el-button>
        </el-form-item>
    </el-form>
</template>
