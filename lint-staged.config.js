// lint-staged.config.js —— 只对暂存区文件做检查
export default {
    '*.{js,ts,tsx,vue}': ['eslint --fix --no-warn-ignored', 'prettier --write'],
    '*.{css,scss,less}': ['stylelint --fix --allow-empty-input', 'prettier --write'],
    '*.{json,md}': ['prettier --write'],
};
