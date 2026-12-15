import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import { fileURLToPath, URL } from 'node:url';

// Element Plus按需自动引入
// import AutoImport from 'unplugin-auto-import/vite'
// import Components from 'unplugin-vue-components/vite'
// import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        vue(),
        // // 自动按需引入ElMessage、ElLoading等JS组件的 API
        // AutoImport({
        //   resolvers: [ElementPlusResolver()]
        // }),
        // // 自动按需引入<el-button>等模板组件，无需手动import
        // Components({
        //   resolvers: [ElementPlusResolver()]
        // })
    ],
    // 配置读取env的路径
    //   envDir: 'env/'
    resolve: {
        alias: {
            // @ 指向 src 目录，导入时用 '@/xxx'
            '@': fileURLToPath(new URL('./src', import.meta.url)),
        },
    },
    css: {
        preprocessorOptions: {
            scss: {
                // 把全局变量scss文件自动注入到每个<style lang="scss">里，可直接用$变量
                // additionalData: `@use "@/styles/var.scss" as *;`
            },
        },
    },
    server: {
        port: 5173, // 前端开发端口
        proxy: {
            // 把 /api开头的请求代理到Go后端，解决跨域,如果不加proxy，go后端需要配置cors策略，比较麻烦
            '/api': {
                target: 'http://localhost:8080', //go后端测试端口
                changeOrigin: true,
            },
        },
    },
});
