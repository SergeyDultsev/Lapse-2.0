import type { FC } from "react";
import classNames from "classnames";
import { UIButton } from "@shared/ui/ui-button/UIButton.tsx";
import { useUser } from "@modules/users/hooks/useUser.ts";
import { useModal } from "@app/providers/ModalProvider.tsx";

import styles from "./DeleteUserModal.module.scss";

export const DeleteUserModal: FC = () => {
    const { deleteUser } = useUser();
    const modal = useModal();

    const handleDelete = () => deleteUser();

    const closeModal = () => modal?.closeModal();

    return (
        <div
            className={classNames(
                'modal-block',
                styles['delete-modal'],
            )}
            onClick={(e) => e.stopPropagation()}
        >
            <div className={styles['delete-modal__content']}>
                <h2 className={styles['delete-modal__title']}>
                    Удаление пользователя
                </h2>
                <p className={styles['delete-modal__description']}>Аккаунт удалиться навсегда</p>
            </div>

            <div className={styles['delete-modal__footer']}>
                <UIButton
                    size={'md'}
                    variant={'danger'}
                    type="button"
                    onClick={handleDelete}
                >
                    Удалить
                </UIButton>

                <UIButton
                    size={'md'}
                    variant={'secondary'}
                    type="button"
                    onClick={closeModal}
                >
                    Отменить
                </UIButton>
            </div>

        </div>
    )
}