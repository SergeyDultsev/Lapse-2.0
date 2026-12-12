
import type { FC } from "react";

import styles from './UISwitcher.module.scss';

interface IVariant {
    name: string;
    label: string;
    value: string;
}

interface IUISwitcherProps {
    variants: IVariant[];
    checked: string;
    onChange: (value: string) => void;
}

export const UISwitcher: FC<IUISwitcherProps> = ({
                                                     variants,
                                                     checked,
                                                     onChange
                                                 }) => {
    return (

        <div
            className={styles["ui-switcher"]}
        >
            {variants.map((item) => (
                <>
                    <input
                        className={styles["ui-switcher__input"]}
                        type="radio"
                        name={item.name}
                        id={`option-${item.value}`}
                        value={item.value}
                        checked={checked === item.value}
                        onChange={() => onChange(item.value)}
                    />

                    <label
                        className={styles["ui-switcher__label"]}
                        htmlFor={`option-${item.value}`}
                    >
                        {item.label}
                    </label>
                </>
            ))}
        </div>

    );
};
