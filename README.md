# Vue 3 + TypeScript + Vite + SCSS 前端脚手架

## 1.环境配置
```bash
# "extends": "@vue/tsconfig/tsconfig.dom.json",-D指的是开放依赖
npm install -D @vue/tsconfig
# Element Plus按需引入插件
npm install -D unplugin-auto-import unplugin-vue-components
```


> 
安装axios、pinia、vue-router、element-plus
```bash
# --save将指定包信息添加到package.json文件的dependencies中
npm install
npm install axios --save
npm install pinia @vue/devtools-api --save
npm install vue-router --save
npm install element-plus --save
npm install scss --save
```