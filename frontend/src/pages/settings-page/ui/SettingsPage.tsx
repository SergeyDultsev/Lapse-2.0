import type { FC } from "react";
import { UIButton } from "@shared/ui/ui-button/UIButton.tsx";
import { createSettingsBarItems } from "@/pages/settings-page/config/settings.config.ts";
import { useModal } from "@app/providers/ModalProvider.tsx";
import { EditUserModal } from "@modules/users/ui/edit-user-modal/EditUserModal.tsx";
import { DeleteUserModal } from "@modules/users/ui/delete-user-form/DeleteUserModal.tsx";
import { UISwitcher } from "@shared/ui/ui-switcher/UISwitcher.tsx";
import { type tTheme, useTheme } from "@app/providers/ThemeProvider.tsx";

import styles from './SettingsPage.module.scss';

export const SettingsPage: FC = () => {
    const modal = useModal();
    const { theme, setTheme } = useTheme();

    const openEditUserModal = () => modal?.openModal(<EditUserModal />)
    const openDeleteUserModal = () => modal?.openModal(<DeleteUserModal />)

    const settingItems = createSettingsBarItems({
        openEditUserModal,
        openDeleteUserModal,
    });

    return (
        <main className="main">
            <section className={styles['settings-bar']}>
                <h3 className={styles['settings-title']}>
                    Настройки
                </h3>

                <hr className={styles['border']} />

                <div className={styles['settings-list']}>
                    {settingItems.map((item) => (
                        <div className={styles['settings-item']} key={item.id}>
                            <div className={styles['settings-item__info']}>
                                <h4 className={styles['settings-item__title']}>
                                    {item.title}
                                </h4>
                                <p className={styles['settings-item__description']}>
                                    {item.description}
                                </p>
                            </div>

                            {item.buttonType && (
                                <UIButton
                                    variant={item.buttonVariant}
                                    type={item.buttonType}
                                    size={item.buttonSize}
                                    onClick={item.onClick}
                                >
                                    {item.buttonText}
                                </UIButton>
                            )}

                            {item.variantSwitcher && (
                                <UISwitcher
                                    variants={item.variantSwitcher}
                                    checked={theme}
                                    onChange={(value) => setTheme(value as tTheme)}
                                >
                                </UISwitcher>
                            )}
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
};