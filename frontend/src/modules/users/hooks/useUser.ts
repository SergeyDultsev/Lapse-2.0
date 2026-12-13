import { useEditDelete, useUserDelete } from "@modules/users/model/user.queries.ts";
import { useState } from "react";

export const useUser = () => {
    const editMutation = useEditDelete();
    const deleteMutation = useUserDelete();

    const [editData, setEditData] = useState({
        username: '',
        email: '',
        password: '',
        repeatPassword: '',
    });

    const setForm = (fieldName: string, value: string) => {
        setEditData(prevData => ({ ...prevData, [fieldName]: value }));
    }

    const deleteUser = () => {
        return deleteMutation.mutate();
    }

    const editUser = (data: {
        username: string,
        email: string,
        password: string,
        repeatPassword: string,
    }) => {
        return editMutation.mutateAsync(data);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        await editUser({
            ...(editData.username && { username: editData.username }),
            ...(editData.email && { email: editData.email }),
            ...(editData.password && { password: editData.password }),
            ...(editData.repeatPassword && { repeatPassword: editData.repeatPassword }),
        })
    };

    return {
        editData,
        deleteUser,
        setForm,
        handleSubmit,
    }
}