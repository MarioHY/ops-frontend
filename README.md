# Vue 3 + TypeScript + Vite + SCSS 前端脚手架

## 1.环境配置

```bash
# "extends": "@vue/tsconfig/tsconfig.dom.json",-D指的是开放依赖
npm install -D @vue/tsconfig
# Element Plus按需引入插件
npm install -D unplugin-auto-import unplugin-vue-components
```

>

安装

- `axios`：基于 Promise 的 HTTP 库
- `pinia`：状态管理库
- `vue-router`：Vue.js 官方路由库
- `element-plus`：基于 Vue 3 的组件库
- `scss`：CSS 预处理器
- `vue-i18n`：国际化插件

```bash
# --save将指定包信息添加到package.json文件的dependencies中
npm install
npm install axios --save
npm install pinia @vue/devtools-api --save
npm install pinia-plugin-persistedstate --save
npm install vue-router --save
npm install element-plus --save
npm install scss --save
npm install vue-i18n@11 --save
```

## 前端服务部署

### 如何部署

1.编译 --> dist  
2.nginx --> 工作目录 --> /usr/share/nginx/html,/var/www/html  
3.COPY dist/ /usr/share/nginx/html --> frontxxx:xxx  
4.push 到镜像仓库  
5.docker run  
6. xx.com / --> front  
xx.com /api --> backend

### 使用docker部署

#### 代码编译

```cmd
npm run build
```

> vi Dockerfile

```dockerfile
FROM node:26-alpine AS build-stage
WORKDIR /app
COPY package*.json ./
RUN npm config set registry https://registry.npmmirror.com && npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build-stage /app/dist /usr/share/nginx/html
EXPOSE 80
```

```bash
docker build -t 192.168.29.14/app/ops-frontend:v1.0 .
```

> 测试

```bash
docker run -it --rm -p 80:80 192.168.29.14/app/ops-frontend:v1.0
```
