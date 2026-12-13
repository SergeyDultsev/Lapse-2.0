import type { IUser } from "@modules/users/model/IUser.ts";
import { apiFetch } from "@shared/api/api-client.ts";

export const useUserApi = () => {

    const getUserById = async (userId: string) =>
        await apiFetch<IUser>(`/users/${userId}`, { method: 'GET' });

    const getRecommendation = async (signal?: AbortSignal) =>
        await apiFetch<IUser>('/users/recommendation', { method: 'GET', signal });

    const getSearch = async (query: string, signal?: AbortSignal) => {
        const params = new URLSearchParams({
            search: query,
        });

        return await apiFetch<IUser>(`/users?${params.toString()}`, { method: 'GET', signal });
    }

    const editUser = async (data: {
        username: string,
        email: string,
        password: string,
        repeatPassword: string,
    }) => {
        await apiFetch<IUser>(`/users/update`, { method: 'PATCH', body: data });
    }

    const deleteUser = async () =>
        await apiFetch<IUser>(`/users/delete`, { method: 'DELETE' });

    return {
        getUserById,
        getRecommendation,
        getSearch,
        editUser,
        deleteUser,
    }
}