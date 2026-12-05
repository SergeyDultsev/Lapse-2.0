import type { IUser } from "@modules/users/model/IUser.ts";
import type { IResponse } from "@shared/interfaces/IResponse.ts";
import { apiFetch } from "@shared/api/api-client.ts";

export const useUserApi = () => {

    const getUserById = async (userId: string) =>
        await apiFetch<IResponse<IUser>>(`/users/${userId}`, { method: 'GET' });

    const getRecommendation = async (userId?: string | null, signal?: AbortSignal) => {
        const url = userId
            ? `/users/recommendation/${userId}`
            : `/users/recommendation`;

        return await apiFetch<IResponse<IUser>>(`${url}`, { method: 'GET', signal });
    }


    const getSearch = async (query: string, signal?: AbortSignal) => {
        const params = new URLSearchParams({
            search: query,
        });

        return await apiFetch<IResponse<IUser>>(`/users?${params.toString()}`, { method: 'GET', signal });
    }

    return {
        getUserById,
        getRecommendation,
        getSearch,
    }
}