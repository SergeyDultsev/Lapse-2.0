import type { FC } from "react";
import { useProfileBar } from '@components/profile-bar/hooks/useProfileBar';
import type { IUser } from '@modules/users/model/IUser.ts';
import { shortyNumber } from "@shared/utils/shortyNumber.ts";
import { UIButton } from "@shared/ui/ui-button/UIButton.tsx";
import { Avatar } from "@modules/users/ui/avatar/ui/Avatar.tsx";

import styles from './ProfileBar.module.scss';

export const ProfileBar: FC<IUser> = (user: IUser) => {
    // TODO: Передавать состояние подписки
    const { buttonUser, me } = useProfileBar(user.userId, false);


    // TODO: Сделать надписи подписчиков/подписок/поста исходя от реально кол-ва
    return (
        <section className={styles['profile']}>
            <div className={styles['profile-info']}>
                <Avatar avatarUrl={user.avatarUrl} username={user.username} />

                <div className={styles['profile-info__content']}>
                    <div className={styles['profile-info__content__top']}>
                        <h2 className={styles['profile-info__content__name']}>{ user.username }</h2>
                        {user.bio && (
                          <p className={styles['profile-info__content__data']}>{ user.bio }</p>
                        )}
                    </div>
                    <div className={styles['profile-info__content__bottom']}>
                        <p className={styles['profile-info__content__data']}>{ shortyNumber(user.meta.countFollowers) } подписчика - (ков)</p>
                        <p className={styles['profile-info__content__data']}>{ shortyNumber(user.meta.countSubscriptions) } подписки - (ок)</p>
                        <p className={styles['profile-info__content__data']}>{ shortyNumber(user.meta.countPosts) } поста - (ов)</p>
                    </div>
                </div>
            </div>

            {me?.userId != user.userId && (
                <div className={styles['profile__btns']}>
                    {buttonUser.map((button) => (
                            <UIButton
                                onClick={button.onClick}
                                variant={button.variant}
                                size={button.size}
                                key={button.children}
                            >
                                { button.children }
                            </UIButton>
                        )
                    )}
                </div>
            )}
        </section>
    );
};
