import { apiFetch } from "@shared/api/api-client.ts";

export const useFollowApi = () => {

    const getFollowers = async (userId?: string | null) =>
        await apiFetch(`/follow/${userId}/followers`, { method: 'GET' });

    const getSubscriptions = async (userId?: string | null) =>
        await apiFetch(`/follow/${userId}/subscriptions`, { method: 'GET' });

    return {
        getFollowers,
        getSubscriptions,
    };
}