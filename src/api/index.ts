// 封装axios
/*
    1.封装可以简化接口调用的代码，可以去掉一些重复的代码
    2.换掉Axios也更简单
*/
import { CONFIG } from '@/config'; // 配置
import router from '@/router'; //
import { ElMessage } from 'element-plus'; // 消息弹窗
import axios from 'axios'; //promise封装的请求
import type { AxiosInstance, AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import type { ResultData } from './interface'; // 返回接口,type声明为类型
import { ResultEnum } from '@/enums/httpEnum';
import storage from '@/utils/storage';

// axios统一全局配置
const config: AxiosRequestConfig = {
    baseURL: import.meta.env.VITE_API_URL as string, // 后端地址，从.env文件读
    timeout: ResultEnum.TIMEOUT, // 默认超时20秒
};

class HttpRequest {
    service: AxiosInstance; // 声明axios实例

    constructor(config: AxiosRequestConfig) {
        this.service = axios.create(config); // 根据定义的全局config配置创建axios实例

        // 请求拦截器
        this.service.interceptors.request.use(
            (config) => {
                console.log('请求拦截器:', config);

                // 如果有token，请求时注入token,??当左边为null或undefined时赋值为右边默认值
                const token = storage.get(CONFIG.TOKEN_NAME) ?? '';
                config.headers.set(CONFIG.TOKEN_NAME, token);

                return Promise.resolve(config);
            },
            (error: AxiosError) => {
                // 请求错误弹出信息框
                ElMessage({
                    type: 'error',
                    message: '请求错误: ' + error.message,
                });
                return Promise.reject(error);
            },
        );

        // 响应拦截器
        this.service.interceptors.response.use(
            (response: AxiosResponse) => {
                const { data } = response; // 取出axios封装的一层data响应体

                if (data.status === ResultEnum.SUCCESS) {
                    // 如果正常200
                    return Promise.resolve(data);
                } else if (data.status === ResultEnum.OVERDUE || data.status === ResultEnum.FORBIDDEN) {
                    // 如果是401认证token过期或者403没权限
                    // window.localStorage.removeItem(CONFIG.TOKEN_NAME);
                    storage.remove(CONFIG.TOKEN_NAME);
                    ElMessage({
                        type: 'warning',
                        message: data.message || '登录已过期，请重新登录',
                    });
                    // router4的currentRoute是ref
                    void (router.currentRoute.value.path != '/login' && router.replace({ path: '/login' }));
                    return Promise.reject(data);
                }
                ElMessage({ type: 'error', message: data.message || '请求失败' });
                return Promise.reject(data);
            },
            (error: AxiosError) => {
                // HTTP层错误
                if (error.message.includes('timeout')) {
                    ElMessage({
                        type: 'error',
                        message: '请求超时，请稍后重试',
                    });
                } else {
                    ElMessage({
                        type: 'error',
                        message: error.message,
                    });
                }
                return Promise.reject(error);
            },
        );
    }

    // 请求方法,?是可选传递参数,第一个是声明T，定义占位符,后面的是使用T
    get<T>(url: string, params?: object): Promise<ResultData<T>> {
        // { params } 是 { params: params }
        // axios的第二个参数是config配置对象，需要加{}
        // 使用const res = await request.get<NodeInfo[]>('/api/node/list', { page: 1, size: 10 })
        return this.service.get(url, { params }) as Promise<ResultData<T>>;
    }

    post<T>(url: string, data?: object): Promise<ResultData<T>> {
        // const res2 = await request.post<LoginResult>('/api/login', { username: 'admin', password: '123' })
        return this.service.post(url, data) as Promise<ResultData<T>>;
    }

    put<T>(url: string, data?: object): Promise<ResultData<T>> {
        // const res3 = await request.put<void>('/api/node/123', { name: '新名字' })
        return this.service.put(url, data) as Promise<ResultData<T>>;
    }

    delete<T>(url: string, params?: object): Promise<ResultData<T>> {
        // const res4 = await request.delete<void>('/api/node/123')
        return this.service.delete(url, { params }) as Promise<ResultData<T>>;
    }
}
// 默认导出实例，给其他文件import使用(命名随意)
export default new HttpRequest(config);
