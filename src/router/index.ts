// 路由实例、url的hash#模式、导入类型
import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router';
import { CONFIG } from '@/config';
import storage from '@/utils/storage';

// 通过glob按通配符匹配导入所以文件，eager立即导入不懒加载，每个文件的内容是{default: RouteRecordRaw }
// 返回{ 文件路径: {default：xxx} }
const modules = import.meta.glob<{ default: RouteRecordRaw }>('./modules/*.ts', { eager: true });

// 拿到所有模块的内容,去掉文件路径这个key
// 取出所有模块的default，按meta.sort排序
const menuRoutes: RouteRecordRaw[] = Object.values(modules)
    .map((m) => m.default)
    .sort((a, b) => {
        // 从小到大排序,如果组件没有写排序优先级，排最前面(负数，a排b前面)
        return (a.meta?.sort ?? 0) - (b.meta?.sort ?? 0);
    });

const routes: RouteRecordRaw[] = [
    {
        // 访问主页就到仪表板
        path: '/',
        redirect: '/dashboard',
    },
    {
        // 登录页面
        path: '/login',
        name: 'Login',
        component: () => import('@/view/login/Index.vue'),
        meta: { requiresAuth: false }, // 自定义vue-router的meta对象
    },
    // 展开数组，把导入的路由写入
    ...menuRoutes,
];

// 创建路由实例
const router = createRouter({
    // 设置历史记录模式，url才用#
    history: createWebHashHistory(),
    routes,
});

// 导出菜单列表，给menuStore传递菜单信息用
export const menuList = menuRoutes;

// 定义一个全局路由，去判断请求链接是否有token
// 全局守卫
router.beforeEach((to) => {
    // from用不到就不声明
    // console.log("next:", next);新版本函数签名不用next，直接return表示

    // 判断本地是否有token
    const token = storage.get(CONFIG.TOKEN_NAME);
    const requireAuth = to.meta.requiresAuth;
    const toLogin: boolean = to.path === '/login';
    // const toLogin = to.path.indexOf('/login'); //如果是/login开头的，会返回0，不是返回01

    if (requireAuth && !token) {
        // 如果网页需要认证，且没有token,去登录
        return '/login';
    }
    if (toLogin && token) {
        // 如果去login页面，但有token，回首页
        return '/';
    }
    // 都正常就return或者return true或者不return
    return;
});
// 把当前模块的router作为默认{default: xxx}导出,让其他文件可以导入
export default router;
