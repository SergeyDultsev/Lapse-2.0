import type { FC } from 'react';
import classNames from 'classnames';
import type { IButtonProps } from "@shared/ui/ui-button/interfaces/IButton.ts";

import styles from './UIButton.module.scss';

export const UIButton: FC<IButtonProps > = (
    {
        children,
        className,
        size,
        variant,
        onClick,
        type = 'button',
        isDisabled,
        isLoading,
        isActive,
    }) => {

    return (
        <button
            className={classNames(
                styles['ui-button'],
                styles[`ui-button__${size}`],
                styles[`ui-button__${variant}`],
                {
                    [styles['ui-button__disabled']]: isDisabled || isLoading,
                    [styles['ui-button__active']]: isActive,
                    [styles['ui-button__loading']]: isLoading,
                },
                className
            )}
            onClick={onClick}
            type={type}
            disabled={isDisabled || isLoading}
        >
            {children}
        </button>
    );
};