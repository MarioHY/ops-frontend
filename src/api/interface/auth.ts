// 登录请求
export interface LoginRequest {
    username: string;
    password: string;
}
// 登录返回
export interface LoginResult {
    token: string;
}
