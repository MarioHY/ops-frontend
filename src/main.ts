import { createApp } from 'vue';
import './styles/index.scss';
import App from './App.vue';
// pinia
import pinia from './store/index';
// router
import router from './router/index';
// ElementPlus
import ElementPlus from 'element-plus';
// 国际化中英文翻译
import i18n from './i18n/index';
import 'element-plus/dist/index.css';
import '@/assets/iconfont/iconfont.js'; // 阿里icon图标库
const app = createApp(App);
app.use(router).use(pinia).use(i18n).use(ElementPlus);
app.mount('#app');
