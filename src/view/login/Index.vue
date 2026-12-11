<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';
import { User, Lock } from '@element-plus/icons-vue'; // element图标
import { ElMessage } from 'element-plus'; // 弹出信息
import { useRouter } from 'vue-router'; // router
import type { FormInstance, FormRules } from 'element-plus';
import { login } from '@/api/modules/auth'; //登录函数
import { CONFIG } from '@/config'; // 全局配置
import { useI18n } from 'vue-i18n'; // i18n国际化
const { t, locale } = useI18n();
import storage from '@/utils/storage';

// 切换中英文
const toggleLang = () => {
    locale.value = locale.value === 'zh' ? 'en' : 'zh';
    // localStorage.setItem('lang', locale.value); // 同样存储到浏览器
    storage.set('lang', locale.value);
};

const loginInfo = reactive<{ username: string; password: string }>({
    username: '',
    password: '',
});
const router = useRouter();
const loginRef = ref<FormInstance>();
// rules下面对应iteam的prop属性进行匹配校验
// blur当选择器的输入框失去焦点时触发
// computed
const rules = computed<FormRules>(() => ({
    username: [{ required: true, message: t('login.usernameRequired'), trigger: 'blur' }],
    password: [{ required: true, message: t('login.passwordRequired'), trigger: 'blur' }],
}));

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
//   if (!formEl) return;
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
            // window.localStorage.setItem(CONFIG.TOKEN_NAME, token);
            storage.set(CONFIG.TOKEN_NAME, token);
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
    <div class="login-page">
        <!-- 右上角语言切换 -->
        <div class="lang-switch" @click="toggleLang">
            {{ locale === 'zh' ? 'English' : '中文' }}
        </div>

        <div class="login-card">
            <div class="login-header">
                <h1 class="login-title">{{ $t('login.title') }}</h1>
                <p class="login-subtitle">{{ $t('login.subtitle') }}</p>
            </div>
            <!-- formRef这个会自动将el-form组件的实例赋值给loginRef.value -->
            <el-form ref="loginRef" :model="loginInfo" :rules="rules" size="large">
                <el-form-item prop="username">
                    <el-input
                        v-model="loginInfo.username"
                        :prefix-icon="User"
                        :placeholder="t('login.username')"
                        clearable
                        autocomplete="off"
                    />
                </el-form-item>

                <el-form-item prop="password">
                    <el-input
                        v-model="loginInfo.password"
                        :prefix-icon="Lock"
                        type="password"
                        :placeholder="t('login.password')"
                        show-password
                        autocomplete="off"
                    />
                </el-form-item>

                <el-form-item>
                    <el-button class="login-btn" type="primary" :disabled="loginButtonDisabled" @click="submitForm">
                        {{ t('login.submit') }}
                    </el-button>
                </el-form-item>
            </el-form>
        </div>

        <!-- <div class="login-copyright">{{ t('login.copyright') }}</div> -->
    </div>
</template>

<style scoped lang="scss">
.lang-switch {
    position: absolute;
    top: 24px;
    right: 24px;
    padding: 6px 16px;
    font-size: 13px;
    color: #6b7280;
    cursor: pointer;
    user-select: none;
    background: rgba(255, 255, 255, 0.6);
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 16px;
    transition: all 0.2s;

    &:hover {
        color: #3b82f6;
        border-color: #3b82f6;
    }
}

.login-page {
    // 配置Elementplus主颜色
    --el-color-primary: #3b82f6;

    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100vh;
    overflow: hidden;
    background: linear-gradient(180deg, #f6f9fc 0%, #edf2f7 100%);

    .login-card {
        width: 400px;
        padding: 48px 40px 40px;
        background: #ffffff;
        border: 1px solid rgba(0, 0, 0, 0.03);
        border-radius: 16px;
        box-shadow: 0 8px 32px rgba(31, 41, 55, 0.06);
    }

    .login-header {
        margin-bottom: 32px;
        text-align: center;

        .login-title {
            margin: 0;
            font-size: 24px;
            font-weight: 600;
            letter-spacing: 1px;
            color: #1f2937;
        }

        .login-subtitle {
            margin: 10px 0 0;
            font-size: 12px;
            letter-spacing: 1px;
            color: #b0b7c3;
        }
    }

    .login-btn {
        width: 100%;
    }

    .login-copyright {
        position: absolute;
        bottom: 24px;
        width: 100%;
        text-align: center;
        font-size: 12px;
        color: #b0b7c3;
    }
    /*
        @media 条件 {
            选择器 {
                样式;
            }
        }
    */
    // 屏幕≤480px时，卡片宽度变90%,min-width是大于
    @media (max-width: 480px) {
        .login-card {
            width: 90%;
            padding: 32px 24px;
        }
    }
}
</style>
