// // 导入创建路由的方法
// import { createRouter, createWebHashHistory } from 'vue-router';
// import { CONFIG } from '../config/index.ts'; // 公共配置
// const Login = () => import('../view/login/Index.vue');
// // const Index = () => import("../view/Index.vue");
// const Layout = () => import('../components/ops-layout/Index.vue');

// // 定义路由映射
// const routes = [
//     {
//         path: '/login',
//         component: Login,
//     },
//     {
//         path: '/',
//         component: Layout,
//     },
// ];

// // 创建路由实例
// const router = createRouter({
//     // 设置历史记录模式
//     history: createWebHashHistory(),
//     routes,
// });

// // 定义一个全局路由，去判断请求链接是否有token
// // 全局守卫
// router.beforeEach((to, from) => {
//     // console.log("next:", next);新版本函数签名不用next，直接return表示
//     const toPath = to.path;
//     const toLogin = toPath.indexOf('/login'); // 如果是/login开头的，会返回0，不是返回01
//     // 判断本地是否有token
//     const tokenstatus = window.localStorage.getItem(CONFIG.TOKEN_NAME);
//     if (toLogin == 0 && tokenstatus) {
//         // 访问的是login，携带了token,return "/"
//         return '/';
//     } else if (toLogin == 0 && !tokenstatus) {
//         // 访问的是login，没有携带token,return
//         return;
//     } else if (tokenstatus) {
//         // 访问的不是login，但携带了token,return
//         return;
//     } else {
//         // 访问的不是login，没有携带token,return "/login"
//         return '/login';
//     }
// });

// // 把当前模块的router作为默认导出,让其他文件可以导入
// export default router;
