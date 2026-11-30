import type { IUser } from "@modules/users/model/IUser.ts";
import type { ILogin, IRegister} from "@modules/auth/model/IAuth.ts";
import { apiFetch } from "@shared/api/api-client.ts";
import type { IResponse } from "@shared/interfaces/IResponse.ts";

export const useAuthApi = () => {

    const register = async (registerData: IRegister) =>
        await apiFetch<IResponse<IUser>>('/auth/register', { method: 'POST', body: registerData });

    const login = async (loginData: ILogin) =>
        await apiFetch<IResponse<IUser>>('/auth/login', { method: 'POST', body: loginData });

    const checkAuth = async () =>
        await apiFetch<IResponse<IUser>>('/auth/me', { method: 'GET' });

    const logout = async () =>
        await apiFetch('/auth/logout', { method: 'POST' });

    const refreshSession = async () =>
        await apiFetch('/auth/refresh', { method: 'POST' });

    return {
        register,
        login,
        checkAuth,
        logout,
        refreshSession,
    }
}