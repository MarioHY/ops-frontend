import { defineStore } from 'pinia';
import { ref } from 'vue';

////////////////// 持久化存储侧边栏折叠状态 ///////////////////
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
        persist: true, // 持久化到localStorage
    },
);
