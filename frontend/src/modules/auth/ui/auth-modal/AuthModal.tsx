'use client';

import type { FC } from "react";

import { AuthForm } from "@modules/auth/ui/auth-form/AuthForm.tsx";
import type { tCredentialsForm } from "@modules/auth/config/auth.config.ts";
import classNames from "classnames";
import { useModal } from "@app/providers/ModalProvider.tsx";


import styles from "./AuthModal.module.scss";

export const AuthModal: FC<{ mode: tCredentialsForm }> = ({ mode }) => {
    const modal = useModal();
    const closeModal = () => modal?.closeModal();

    return (
        <div
            className={classNames(
                'modal-block',
                styles['auth-modal'],
            )}
            onClick={(e) => e.stopPropagation()}
        >
            <AuthForm
                mode={mode}
                onCloseModal={closeModal}
            />
        </div>
    );
};