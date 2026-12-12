import type { ReactNode } from "react";

export type tButtonVariant = 'primary' | 'secondary' | 'danger' | 'success';
export type tButtonType = 'button' | 'submit' | 'reset';
export type tButtonSize = 'sm' | 'md' | 'lg';

export interface IButtonProps  {
    children: ReactNode;
    size?: tButtonSize;
    variant?: tButtonVariant;
    className?: string;
    onClick?: () => void;
    type?: tButtonType;
    isDisabled?: boolean;
    isLoading?: boolean;
    isActive?: boolean;
}
