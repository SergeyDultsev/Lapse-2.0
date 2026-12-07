import type { IButtonProps } from "@shared/ui/ui-button/UIButton.tsx";

export const createButtonsUsers = (isFollowed: boolean): IButtonProps[] => [
    {
        children: isFollowed ? 'Отписаться' : 'Подписаться',
        variant: 'primary',
        size: 'md',
        onClick: () => isFollowed ? console.log('on follow') : console.log('follow'),
    },
];