// Interface主要是写代码阶段提示结构，ts编译成js会消失
// 后端统一返回结构
export interface ResultData<T = unknown> {
    status: number; // 业务状态码
    message: string; // 提示信息
    data: T; // 数据
}

// 宽松临时占位,允许任意字段
export interface Temp {
    [key: string]: any;
}
