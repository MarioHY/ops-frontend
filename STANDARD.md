# 项目规范文档

## 1.项目文件命名规范
* 组件文件.vue：以组件名命名，使用PascalCase，如`MyComponent.vue`
* 代码文件.ts：以功能名命名，使用camelCase，如`myFunction.ts`
* 目录：小写，如`feature`

## 2.Prettier配置
安装Prettier
```bash
npm install prettier
```

安装VSCode插件
* **Prettier - Code formatter**

创建`prettier.config.js`配置
```javascript
/**
 * @see https://prettier.io/docs/configuration
 * @type {import("prettier").Config}
 */
const config = {
    printWidth: 120,// 一行最多120字符
    tabWidth: 4,// 使用4个空格缩进
    useTabs: false,// 不使用tab缩进，而使用空格
    semi: true,// 行尾需要有分号
    singleQuote: true,// 使用单引号代替双引号
    quoteProps: 'as-needed',// 对象的key仅在必要时用引号
    jsxSingleQuote: false,// jsx不使用单引号，而使用双引号
    trailingComma: 'all',// 末尾使用逗号
    bracketSpacing: true,// 大括号内的首尾需要空格 { foo: bar }
    jsxBracketSameLine: false,// jsx标签的反尖括号需要换行
    arrowParens: 'always',// 箭头函数，只有一个参数的时候，也需要括号
    rangeStart: 0,// 每个文件格式化的范围是文件的全部内容
    rangeEnd: Infinity,
    requirePragma: false,// 不需要写文件开头的@prettier
    insertPragma: false,// 不需要自动在文件开头插入@prettier
    proseWrap: 'never',// 使用默认的折行标准
    htmlWhitespaceSensitivity: 'ignore',// 根据显示样式决定html要不要折行
    endOfLine: 'auto',// 换行符使用lf
};
export default config;
```
创建`.prettierignore`配置
```txt
# https://www.prettier.cn/docs/ignore
/dist/*
.local
/node_modules/**

/public/*
```

## 3.ESLint代码规范
安装ESLint相关插件
```bash
npm install -D eslint eslint-plugin-vue @vue/eslint-config-typescript @vue/eslint-config-prettier
```

安装VSCode插件
* **ESLint**


创建`eslint.config.js`配置ESLint
```javascript
// @see: https://eslint.org/docs/latest/use/configure/configuration-files
import pluginVue from 'eslint-plugin-vue'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'

export default defineConfigWithVueTs(
  // 检查文件的范围
  {
    name: 'app/files',
    files: ['**/*.{ts,mts,tsx,vue}'],
  },
  // 忽略目录
  {
    name: 'app/ignores',
    ignores: ['**/dist/**', '**/dist-ssr/**', '**/coverage/**'],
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
      'vue/multi-word-component-names': 'error',   // 组件名必须多单词
      '@typescript-eslint/no-explicit-any': 'warn', // 尽量别用any，用就警告
    },
  },
)

```

## 4.Stylelint样式规范
安装Stylelint相关插件
* stylelint：核心
* stylelint-config-standard-scss：SCSS官方标准规则
* stylelint-config-recommended-vue：识别.vue里的`<style>`块
* stylelint-config-recess-order：CSS属性书写顺序
* postcss-html：解析.vue/.html的语法

```bash
npm install -D stylelint stylelint-config-standard-scss stylelint-config-recommended-vue stylelint-config-recess-order postcss-html
```

安装vscode插件
* **Stylelint**

创建`stylelint.config.js`配置StyleLint
```javascript
// @see: https://stylelint.io/user-guide/configure/ 

export default {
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
    'property-no-unknown': null, // 允许未知属性
  },
}
```
`.vscode`新建`settings.json`配置StyleLint
```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.stylelint": "explicit",// 仅手动保存时触发
    "source.fixAll.eslint": "explicit"
  },
  "files.eol": "\n"
}
```

## 5.EditorConfig编码一致性

安装vscode插件
* **EditorConfig**

创建`.editorconfig`配置EditorConfig
```javascript
# https://editorconfig.org/#example-file
root = true

[*]
charset = utf-8
end_of_line = lf
insert_final_newline = true
indent_style = space
indent_size = 4
trim_trailing_whitespace = true

[*.md]
trim_trailing_whitespace = false
```

## 6.Git提交规范

安装操作git的工具
```bash
# husky: 操作git钩子的工具
# lint-staged: 只对git暂存区的文件进行lint检查
# commitlint: commit信息校验工具
npm install -D husky lint-staged @commitlint/cli @commitlint/config-conventional
```

初始化husky

```bash
# 在项目根目录创建.husky/文件夹，里面有一个默认的pre-commit文件
# 在package.json的scripts里加上"prepare": "husky"
npx husky init
```

创建两个钩子工具  

替换`.husky/pre-commit`内容，提交前执行lint-staged
```bash
npx lint-staged
```

创建`.husky/commit-msg`文件,校验commit信息
```bash
npx --no-install commitlint --edit "$1"
```

创建`lint-staged.config.js`配置
```javascript
// lint-staged.config.js —— 只对暂存区文件做检查
export default {
  '*.{js,ts,tsx,vue}': ['eslint --fix', 'prettier --write'],
  '*.{css,scss,less}': ['stylelint --fix', 'prettier --write'],
  '*.{json,md}': ['prettier --write'],
}
```

创建`commitlint.config.js`配置
```javascript
// https://cz-git.qbenben.com/zh/guide
// commitlint.config.js,校验commit message合不合规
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
}
```

安装git标准格式的文字规范适配器
```bash
# czg生成规范的git提交菜单
npm install -D czg
```
创建配置文件`.czrc`配置czg
```javascript
{
  "$schema": "https://raw.githubusercontent.com/Zhengqbbb/cz-git/refs/tags/v1.14.1/docs/public/schema/cz-git.json",
  "useEmoji": true,
  "scopes": ["frontend", "backend", "api", "docs"],
  "allowCustomScopes": true,
  "allowEmptyScopes": true,
  "allowBreakingChanges": ["feat", "fix"],
  "types": [
    { "value": "feat", "name": "feat:     🚀  A new feature", "emoji": "🚀" },
    { "value": "fix", "name": "fix:      🧩  A bug fix", "emoji": "🧩" },
    { "value": "docs", "name": "docs:     📚  Documentation only changes", "emoji": "📚" },
    { "value": "style", "name": "style:    🎨  Changes that do not affect the meaning of the code", "emoji": "🎨" },
    { "value": "refactor", "name": "refactor: ♻️   A code change that neither fixes a bug nor adds a feature", "emoji": "♻️" },
    { "value": "perf", "name": "perf:     ⚡️  A code change that improves performance", "emoji": "⚡️" },
    { "value": "test", "name": "test:     ✅  Adding missing tests or correcting existing tests", "emoji": "✅" },
    { "value": "build", "name": "build:    📦️   Changes that affect the build system or external dependencies", "emoji": "📦️" },
    { "value": "ci", "name": "ci:       🎡  Changes to our CI configuration files and scripts", "emoji": "🎡" },
    { "value": "chore", "name": "chore:    🔨  Other changes that don't modify src or test files", "emoji": "🔨" },
    { "value": "revert", "name": "revert:   ⏪️  Reverts a previous commit", "emoji": "⏪️" }
  ],
  "messages": {
    "type": "Select the type of change that you're committing:",
    "scope": "Denote the SCOPE of this change (optional):",
    "customScope": "Denote the SCOPE of this change:",
    "subject": "Write a SHORT, IMPERATIVE tense description of the change:\n",
    "body": "Provide a LONGER description of the change (optional). Use \"|\" to break new line:\n",
    "breaking": "List any BREAKING CHANGES (optional). Use \"|\" to break new line:\n",
    "footer": "List any ISSUES by this change. E.g.: #31, #34:\n",
    "confirmCommit": "Are you sure you want to proceed with the commit above?"
  }
}
```

使用
```bash
npx czg          # 弹交互菜单，替代原来的git cz/git commit
```
