import { createI18n } from 'vue-i18n';
import zh from './modules/zh';
import en from './modules/en';
import storage from '@/utils/storage';

const i18n = createI18n({
    legacy: false, // 用Composition API模式
    locale: storage.get('lang') || 'zh', // 用户语言默认中文
    globalInjection: true, // 全局注入$t
    messages: { zh, en },
});

export default i18n;
