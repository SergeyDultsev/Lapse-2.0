import type { FC } from "react";
import { EditUserForm } from "@modules/users/ui/edit-user-form/EditUserForm.tsx";
import classNames from "classnames";

import styles from './EditUserModal.module.scss';
import { useModal } from "@app/providers/ModalProvider.tsx";

export const EditUserModal: FC = () => {
    const modal = useModal();
    const closeModal = () => modal?.closeModal();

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