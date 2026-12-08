import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useAppStore = defineStore(
    'app',
    () => {
        // 侧边栏折叠状态
        const isCollapse = ref(false);

        const toggleCollapse = () => {
            isCollapse.value = !isCollapse.value;
        };

        return { isCollapse, toggleCollapse };
    },
    {
        persist: true, // 持久化到 localStorage，刷新后记住折叠状态
    },
);
