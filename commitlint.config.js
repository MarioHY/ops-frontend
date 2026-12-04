// https://cz-git.qbenben.com/zh/guide
// commitlint.config.js —— 校验 commit 信息格式
export default {
    extends: ['@commitlint/config-conventional'],
    rules: {
        // type只能是下面这些，否则提交失败
        'type-enum': [
            2,
            'always',
            ['feat', 'fix', 'docs', 'style', 'refactor', 'perf', 'test', 'build', 'ci', 'chore', 'revert'],
        ],
    },
};
