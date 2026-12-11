'use client';

import type { FC } from "react";
import { EditUserForm } from "@modules/users/ui/edit-user-form/editUserForm.tsx";
import classNames from "classnames";

import styles from './EditUserModal.module.scss';

export const EditUserModal: FC = () => {
    return (
        <div
            className={classNames(
                'modal-block',
                styles['edit-modal'],
            )}
            onClick={(e) => e.stopPropagation()}
        >
            <EditUserForm />
        </div>
    );
};