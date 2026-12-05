// 声明自定义环境变量的类型
/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_APP_TITLE: string;
    readonly VITE_API_URL: string;
    // 新增环境变量继续加：
    // readonly VITE_PORT: number
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
