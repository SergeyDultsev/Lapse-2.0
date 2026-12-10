import {useMutation, useQuery } from '@tanstack/react-query';
import { userKeys } from './user.key';
import { useUserApi } from "@modules/users/api/useUserApi.ts";
import {useNavigate} from "react-router";

export const useUser = (id: string) => {
    const { getUserById } = useUserApi();

    return useQuery({
        queryKey: userKeys.user(id),
        queryFn: () => getUserById(id),
        enabled: !!id,
    });
};

export const useUsersRecommendation = (id?: string | null) => {
    const { getRecommendation } = useUserApi();

    return useQuery({
        queryKey: userKeys.recommendation(id ?? undefined),
        queryFn: ({ signal }) => getRecommendation(signal),
    });
};

export const useUsersSearch = (query?: string) => {
    const { getSearch } = useUserApi();

    const normalizedQuery = query?.trim() ?? '';

    return useQuery({
        queryKey: userKeys.search(query),
        queryFn: ({ signal }) => getSearch(normalizedQuery, signal),
        enabled: Boolean(normalizedQuery),
    });
};

export const useUserDelete = () => {
    const { deleteUser } = useUserApi();
    const navigate = useNavigate();

    return useMutation({
        mutationFn: deleteUser,
        onSuccess: () => {
            navigate('/');
        }
    })
};