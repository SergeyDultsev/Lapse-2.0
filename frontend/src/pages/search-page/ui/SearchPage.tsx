import { type FC, useState} from "react";
import { UIButton } from "@shared/ui/ui-button/UIButton.tsx";
import { UIIcon } from "@shared/ui/ui-icon/UIIcon.tsx";
import { useDebounce } from "@shared/hooks/useDebounce.ts";
import { useUsersRecommendation, useUsersSearch } from "@modules/users/model/user.queries.ts";
import { useNavigate } from "react-router";
import { Avatar } from "@modules/users/ui/avatar/ui/Avatar.tsx";
import type { IUser } from "@modules/users/model/IUser.ts";

import styles from "./SearchPage.module.scss";

type tEntityChoice = 'user' | 'post';

export const SearchPage: FC = () => {
    const [debouncedSearch, setDebouncedSearch] = useState<string>('');
    const [entityChoice, setEntityChoice] = useState<tEntityChoice>('user');

    const navigate = useNavigate();

    const updateDebouncedSearch= useDebounce((q: string) => {
        setDebouncedSearch(q);
    });

    const handleSearch= (val: string) => {
        updateDebouncedSearch(val);
    }

    const hasQuery = Boolean(debouncedSearch.trim());

    const {
        data: recommendations = [],
        isLoading: isLoadingRecommendation,
        isError: isErrorRecommendation,
    } = useUsersRecommendation();

    const {
        data: searchData = [],
        isLoading: isLoadingSearch,
        isError: isErrorSearch,
    } = useUsersSearch(debouncedSearch);

    const handleRedirect = (userId: string) => navigate(`/profile/${userId}`);

    const isLoading = hasQuery ? isLoadingSearch : isLoadingRecommendation;
    const isError = hasQuery ? isErrorSearch : isErrorRecommendation;

    const usersRender: IUser[] = hasQuery ? searchData : recommendations;

    return (
        <main className={'main'}>
            <section className={styles['search-bar']}>
                <div className={styles['search-bar__top']}>
                    <div className={styles['search_block']}>
                        <UIIcon name={'Search'} />
                        <input
                            className={styles['search-input']}
                            placeholder={'Поиск...'}
                            onChange={(e) => handleSearch(e.target.value)}
                        />
                    </div>
                    <UIButton
                        size={'md'}
                        variant={'primary'}
                    >
                        Фильтры
                    </UIButton>
                </div>

                <div className={styles['search-bar__bottom']}>
                    <UIButton
                        size={'sm'}
                        variant={'primary'}
                        isActive={entityChoice === 'user'}
                        onClick={() => setEntityChoice('user')}
                    >
                        Пользователи
                    </UIButton>
                    <UIButton
                        size={'sm'}
                        variant={'primary'}
                        isActive={entityChoice === 'post'}
                        onClick={() => setEntityChoice('post')}
                    >
                        Посты
                    </UIButton>
                </div>
            </section>

            <section className={styles['user-list']}>
                {isLoading && <p>Загрузка рекомендаций...</p>}
                {isError && <p>Не удалось загрузить пользователей</p>}

                {usersRender?.map((user) => (
                    <article
                        key={user.userId}
                        className={styles['user-item']}
                        onClick={() => handleRedirect(user.userId)}
                    >
                        <div className={styles['user-item__left']}>
                            <Avatar avatarUrl={user.avatarUrl} username={user.username} />

                            <div className={styles['user-item__left__info']}>
                                <h2 className={styles['user-item__left__info__name']}>{user.username}</h2>
                                <p className={styles['user-item__left__info__description']}>{user.bio}</p>
                            </div>
                        </div>

                        <UIButton
                            size={'sm'}
                            variant={'primary'}
                            onClick={(e) => {
                                e.stopPropagation();
                            }}
                        >
                            Подписаться
                        </UIButton>
                    </article>
                ))}
            </section>
        </main>
    );
};