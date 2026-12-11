'use client';

import type { FC } from "react";
import { EditUserForm } from "@modules/users/ui/edit-user-form/editUserForm.tsx";

import styles from './editUserModal.module.scss';

export const EditUserModal: FC = () => {
    return (
        <div
            className={styles['user-edit-modal']}
            onClick={(e) => e.stopPropagation()}
        >
            <EditUserForm />
        </div>
    );
};