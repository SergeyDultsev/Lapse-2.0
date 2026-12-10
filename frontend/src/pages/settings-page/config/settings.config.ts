import type { tButtonSize, tButtonType, tButtonVariant } from '@shared/ui/ui-button/interfaces/IButton.ts';
import type { IUser } from "@modules/users/model/IUser.ts";


export interface SettingsItem {
    id: 'username' | 'bio' | 'theme' | 'delete';
    title: string;
    description: string;
    buttonText?: string;
    buttonSize?: tButtonSize;
    buttonVariant?: tButtonVariant;
    buttonType?: tButtonType;
    onClick?: () => void;
}

export const createSettingsBarItems = (
    userData: IUser | null,
    fn: {
        deleteUser: () => void;
    }
): SettingsItem[] => [
    {
        id: 'username',
        title: 'Имя пользователя',
        description: userData?.username ?? 'Not Found',
        buttonText: 'Изменить имя',
        buttonSize: 'sm',
        buttonVariant: 'primary',
        buttonType: 'button',
    },
    {
        id: 'bio',
        title: 'Описание профиля',
        description: userData?.bio ?? 'Not Found',
        buttonText: 'Изменить описание',
        buttonSize: 'sm',
        buttonVariant: 'primary',
        buttonType: 'button',
    },
    {
        id: 'theme',
        title: 'Тема сайта',
        description: 'Как сайт выглядит на вашем устройстве',
        buttonText: 'Тема',
        buttonSize: 'sm',
        buttonVariant: 'primary',
        buttonType: 'button',
    },
    {
        id: 'delete',
        title: 'Удалить аккаунт',
        description: 'Вы можете восстановится аккаунт в течении 30 дней',
        buttonText: 'Удалить аккаунт',
        buttonSize: 'sm',
        buttonVariant: 'danger',
        buttonType: 'button',
        onClick: () => fn.deleteUser(),
    },
];