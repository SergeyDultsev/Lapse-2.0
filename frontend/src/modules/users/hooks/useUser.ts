import { useUserDelete } from "@modules/users/model/user.queries.ts";

export const useUser = () => {
    const deleteMutation = useUserDelete();

    const deleteUser = () => {
        return deleteMutation.mutate();
    }

    return {
        deleteUser
    }
}