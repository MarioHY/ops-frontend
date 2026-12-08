import { createApp } from 'vue';
import './styles/index.scss';
import App from './App.vue';
// pinia
import { createPinia } from 'pinia';
// router
import router from './router/index';
// ElementPlus
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
const app = createApp(App);
const pinia = createPinia();
app.use(router).use(pinia).use(ElementPlus);
app.mount('#app');
