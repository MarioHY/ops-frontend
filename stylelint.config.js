export default {
    ignores: ['src/assets/**'], // iconfont等生成文件

    extends: [
        'stylelint-config-standard-scss',
        'stylelint-config-recommended-vue/scss',
        'stylelint-config-recess-order',
    ],
    overrides: [
        // 让Stylelint能扫描.vue/.html里<style>标签内的样式
        {
            files: ['**/*.{vue,html}'],
            customSyntax: 'postcss-html',
        },
    ],
    rules: {
        // 只保留正确性类规则，格式化交给Prettier
        'selector-pseudo-class-no-unknown': [
            true,
            {
                ignorePseudoClasses: ['global', 'v-deep', 'deep'], // 兼容 Vue深度选择器
            },
        ],
        // 规则忽略特定的字体名称
        'font-family-no-missing-generic-family-keyword': [
            true,
            {
                ignoreFontFamilies: ['iconfont'],
            },
        ],
        'property-no-unknown': null, // 允许未知属性
    },
};
