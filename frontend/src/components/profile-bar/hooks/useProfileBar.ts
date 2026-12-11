import { useMe } from '@modules/auth/model/auth.queries';
import { useMemo } from 'react';
import {  createButtonsUsers } from '@components/profile-bar/config/profile.config';

export const useProfileBar = (id: string, isFollowed: boolean) => {
    const { data: me } = useMe();

    const buttonUser = useMemo(
        () => createButtonsUsers(isFollowed),
        [id, isFollowed],
    );

    return {
        buttonUser,
        me,
    };
};