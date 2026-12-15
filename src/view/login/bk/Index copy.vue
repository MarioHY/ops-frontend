<script lang="ts" setup>
import { reactive, ref, watch } from 'vue';
import { User, Lock } from '@element-plus/icons-vue'; // element图标
import { ElMessage } from 'element-plus'; // 弹出信息
import { useRouter } from 'vue-router'; // router
import type { FormInstance, FormRules } from 'element-plus';
import { login } from '@/api/modules/auth'; //登录函数
import { CONFIG } from '@/config'; // 全局配置

const loginInfo = reactive<{ username: string; password: string }>({
    username: '',
    password: '',
});
const router = useRouter();
const loginRef = ref<FormInstance>();
// rules下面对应iteam的prop属性进行匹配校验
// blur当选择器的输入框失去焦点时触发
const rules: FormRules = reactive({
    username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
    password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
});
// 动态绑定disabled属性
const loginButtonDisabled = ref(true);
// 监听username和password输入情况
watch([() => loginInfo.username, () => loginInfo.password], () => {
    // 这个validate是表单暴露的校验方法，执行一次全表单校验
    // ?如果undefined，跳过不执行
    loginRef.value?.validate((valid) => {
        // valid => true
        if (valid) {
            // 表单校验成功
            loginButtonDisabled.value = false;
        } else {
            loginButtonDisabled.value = true;
        }
    });
});
// 实现一个登录接口
// promise中,new Promise(...)了里面代码立即执行
// .then是成功回调函数，resolve(...)被调用执行该回调
// .catch是失败回调,reject(...)被调用执行该回调
// then和catch都是等待结果，等于login发请求返回promise
// async函数,即使你return普通值，也会被自动包成 Promise(副作用),await只能在async用，
// await等该Promise完成，拿到结果后再继续往下走
// const submitForm = async (formEl: FormInstance | undefined) => {
const submitForm = async () => {
    console.log('loginInfo:', loginInfo);
    try {
        // 输出为resolve传入的值
        const response = await login({
            username: loginInfo.username,
            password: loginInfo.password,
        });
        if (response.status === 200) {
            // 先拿到token
            const token = response.data.token;
            // 浏览器存储token
            window.localStorage.setItem(CONFIG.TOKEN_NAME, token);
            // 登录成功
            ElMessage({
                message: response.message,
                type: 'success',
            });
            // 跳转首页,replace跳转首页不需要后退
            router.replace('/');
        }
    } catch (error) {
        // 拦截的是reject(data)中的data，error也就是data
        // 拦截器弹过错误提示，这里不弹
        console.log('登录失败', (error as { message: string }).message);
    }
};
</script>

<template>
    <div id="center">
        <el-card style="max-width: 480px">
            <h3>后台管理系统</h3>
            <!-- formRef这个会自动将el-form组件的实例赋值给loginRef.value -->
            <el-form
                ref="loginRef"
                style="max-width: 600px"
                :model="loginInfo"
                :rules="rules"
                label-width="auto"
                class="demo-ruleForm"
            >
                <el-form-item label="用户名" prop="username" class="form-item">
                    <el-input
                        :prefix-icon="User"
                        v-model="loginInfo.username"
                        autocomplete="off"
                        clearable
                        placeholder="请输入用户名"
                    />
                </el-form-item>

                <el-form-item label="密码" prop="password" class="form-item">
                    <el-input
                        v-model="loginInfo.password"
                        :prefix-icon="Lock"
                        type="password"
                        placeholder="请输入密码"
                        show-password
                        autocomplete="off"
                    />
                </el-form-item>

                <el-form-item>
                    <el-button
                        style="margin: 10px auto 0px auto"
                        :disabled="loginButtonDisabled"
                        type="primary"
                        @click="submitForm()"
                    >
                        登录
                    </el-button>
                </el-form-item>
            </el-form>
        </el-card>
    </div>
</template>

<style lang="scss" scoped>
/* 自定义的样式 */
.form-item {
    width: 280px;
    margin: 0 auto 10px auto;
}
</style>
