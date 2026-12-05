import request from '@/api';// 封装的请求
import type { LoginRequest, LoginResult } from '@/api/interface/auth'; // 请求、返回的接口
import { API_CONFIG } from '@/config';

export const login = (data: LoginRequest) => {
    return request.post<LoginResult>(API_CONFIG.loginApi, data);
};
