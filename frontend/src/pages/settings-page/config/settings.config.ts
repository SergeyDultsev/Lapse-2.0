import type { tButtonSize, tButtonType, tButtonVariant } from '@shared/ui/ui-button/interfaces/IButton.ts';
import type { IVariantSwitcher } from "@shared/ui/ui-switcher/UISwitcher.tsx";

export interface SettingsItem {
    id: 'about' | 'theme' | 'delete';
    title: string;
    description: string;
    buttonText?: string;
    buttonSize?: tButtonSize;
    buttonVariant?: tButtonVariant;
    buttonType?: tButtonType;
    variantSwitcher?: IVariantSwitcher[];
    onClick?: () => void;
}

interface ISettingsActions {
    openEditUserModal: () => void;
    openDeleteUserModal: () => void;
}

export const createSettingsBarItems = (
    fn: ISettingsActions,
): SettingsItem[] => [
    {
        id: 'about',
        title: 'О себе',
        description: 'Информация о вас: имя, фото и описание',
        buttonText: 'Изменить информацию о себе',
        buttonSize: 'sm',
        buttonVariant: 'primary',
        buttonType: 'button',
        onClick: fn.openEditUserModal,
    },
    {
        id: 'theme',
        title: 'Тема сайта',
        description: 'Как сайт выглядит на вашем устройстве',
        variantSwitcher: [
            {
                name: 'theme',
                label: `Светлая`,
                value: 'light',
            },
            {
                name: 'theme',
                label: `Темная`,
                value: 'dark',
            },
            {
                name: 'theme',
                label: `Системная`,
                value: 'system',
            },
        ],
    },
    {
        id: 'delete',
        title: 'Удалить аккаунт',
        description: 'Аккаунт будет удален безвозвратно',
        buttonText: 'Удалить аккаунт',
        buttonSize: 'sm',
        buttonVariant: 'danger',
        buttonType: 'button',
        onClick: fn.openDeleteUserModal,
    },
];