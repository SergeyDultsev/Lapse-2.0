import { type FC, useMemo, useState } from "react";
import { ProfileBar } from "@components/profile-bar/ui/ProfileBar.tsx";
import { useUser } from "@modules/users/model/user.queries.ts";
import { useParams } from "react-router";
import { UISwitcher } from "@shared/ui/ui-switcher/UISwitcher.tsx";

type tEntityChoice = 'posts' | 'followers' | 'subscribe';

export const ProfilePage: FC = () => {
    const { userId } = useParams<{ userId: string }>();

    const [entityChoice, setEntityChoice] = useState<tEntityChoice>('posts');

    const {
        data: user,
        isLoading,
        isError
    } = useUser(userId ?? '');

    const variantsEntities = useMemo(() => {
        if (!user) return [
            {
                name: 'entity',
                label: `0 Постов`,
                value: 'posts',
            },
            {
                name: 'entity',
                label: `0 Подписчиков`,
                value: 'followers',
            },
            {
                name: 'entity',
                label: `0 Подписок`,
                value: 'subscribe',
            },
        ];

        return [
            {
                name: 'entity',
                label: `${user.meta.countPosts} Поста`,
                value: 'posts',
            },
            {
                name: 'entity',
                label: `${user.meta.countFollowers} Подписчик`,
                value: 'followers',
            },
            {
                name: 'entity',
                label: `${user.meta.countSubscriptions} Подписки`,
                value: 'subscribe',
            },
        ];
    }, [user]);

    return (
        <main className={'main'}>
            {isLoading && <p>Загрузка пользователя...</p>}
            {isError && <p>Не удалось загрузить пользователя</p>}

            {user && <ProfileBar {...user} />}

            <UISwitcher
                variants={variantsEntities}
                checked={entityChoice}
                onChange={(value) => setEntityChoice(value as tEntityChoice)}
            />
        </main>
    );
};