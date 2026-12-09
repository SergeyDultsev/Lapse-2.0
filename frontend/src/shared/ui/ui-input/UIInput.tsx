import { type FC } from 'react';
import styles from './UIInput.module.scss';
import classNames from 'classnames';
import type { IInput } from "@shared/ui/ui-input/interfaces/IInput.ts";

export const UIInput: FC<IInput> = (
    {
        placeholder,
        typeInput,
        type,
        className,
        required,
        name,
        value,
        onChange,
    }
) => {
    return (
        <input
            className={classNames(
                styles['ui-input'],
                styles[`ui-input__${typeInput}`],
                className
            )}
            type={type}
            placeholder={placeholder}
            required={required}
            value={value}
            onChange={(e) => onChange && onChange(name || e.target.value, e.target.value)}
        />
    );
};