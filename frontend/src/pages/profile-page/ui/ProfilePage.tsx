import { type FC, useState} from "react";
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

    const variantsEntities = [
        {
            name: 'entity', label: 'Посты', value: 'posts',
        },
        {
            name: 'entity', label: 'Подписчики', value: 'followers',
        },
        {
            name: 'entity', label: 'Подписки', value: 'subscribe',
        }
    ];

    return (
        <main className={'main'}>
            {isLoading && <p>Загрузка пользователя...</p>}
            {isError && <p>Не удалось загрузить пользователя</p>}

            {user && <ProfileBar {...user} />}

            <UISwitcher
                variants={variantsEntities}
                checked={entityChoice}
                onChange={() => setEntityChoice}
            />
        </main>
    );
};