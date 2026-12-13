// @see: https://eslint.org/docs/latest/use/configure/configuration-files
import pluginVue from 'eslint-plugin-vue';
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript';
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting';

export default defineConfigWithVueTs(
    // 检查文件的范围
    {
        name: 'app/files',
        files: ['**/*.{ts,mts,tsx,vue}'],
    },
    // 忽略目录
    {
        name: 'app/ignores',
        ignores: [
            '**/dist/**',
            '**/dist-ssr/**',
            '**/coverage/**',
            '**/assets/iconfont/**', //忽略阿里iconfont生成的文件
        ],
    },
    // Vue基础规则,essential只开必须的规则,够用就行
    pluginVue.configs['flat/essential'],
    // TypeScript推荐规则
    vueTsConfigs.recommended,
    // 关闭所有会和Prettier冲突的格式化规则
    skipFormatting,
    // 自己的自定义规则
    {
        name: 'app/rules',
        rules: {
            'vue/multi-word-component-names': 'off', // 组件名必须多单词关闭
            '@typescript-eslint/no-explicit-any': 'warn', // 尽量别用any，用就警告
        },
    },
);
