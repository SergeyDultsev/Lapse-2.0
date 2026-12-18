import type { FC } from "react";
import { EditUserForm } from "@modules/users/ui/edit-user-form/EditUserForm.tsx";
import classNames from "classnames";
import { useModal } from "@/app/providers/Modal/useModal.ts";

import styles from './EditUserModal.module.scss';

export const EditUserModal: FC = () => {
    const { closeModal } = useModal();

    return (
        <div
            className={classNames(
                'modal-block',
                styles['edit-modal'],
            )}
            onClick={(e) => e.stopPropagation()}
        >
            <EditUserForm onCloseModal={closeModal} />
        </div>
    );
};