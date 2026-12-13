import  { type FC, useId} from "react";

import styles from './UISwitcher.module.scss';

export interface IVariantSwitcher {
    name: string;
    label: string;
    value: string;
}

interface IUISwitcherProps {
    variants: IVariantSwitcher[];
    checked: string;
    onChange: (value: string) => void;
}

export const UISwitcher: FC<IUISwitcherProps> = ({ variants, checked, onChange }) => {
    const uniqueId = useId();

    return (
        <div className={styles["ui-switcher"]} role="radiogroup">
            {variants.map((item) => {
                const inputId = `${uniqueId}-${item.value}`;

                return (
                    <div
                        className={styles["ui-switcher__item"]}
                        key={item.value}
                    >
                        <input
                            className={styles["ui-switcher__input"]}
                            type="radio"
                            name={item.name}
                            id={inputId}
                            value={item.value}
                            checked={checked === item.value}
                            onChange={() => onChange(item.value)}
                        />
                        <label className={styles["ui-switcher__label"]} htmlFor={inputId}>
                            {item.label}
                        </label>
                    </div>
                );
            })}
        </div>
    );
};
