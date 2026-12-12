import  { type FC, useState} from "react";

import { UIInput } from "@shared/ui/ui-input/UIInput.tsx";
import { UIButton } from "@shared/ui/ui-button/UIButton.tsx";

import styles from './EditUserForm.module.scss';

export const EditUserForm: FC = () => {

    const [editData, setEditData] = useState({
        username: '',
        email: '',
        password: '',
        repeatPassword: '',
    });

    const setForm = (fieldName: string, value: string) => {
        setEditData(prevData => ({ ...prevData, [fieldName]: value }));
    }

    return (
        <form className={styles['edit-form']}>

            <h2 className={styles['edit-form__title']}>
                Изменение профиля
            </h2>

            <div className={styles['edit-form__block']}>
                <UIInput
                    name="username"
                    typeInput={'base'}
                    type={'text'}
                    placeholder={'Имя пользователя'}
                    required={true}
                    value={editData['username']}
                    onChange={setForm}
                />
                <UIInput
                    name="email"
                    typeInput={'base'}
                    type={'text'}
                    placeholder={'Почта'}
                    required={true}
                    value={editData['email']}
                    onChange={setForm}
                />
                <UIInput
                    name="password"
                    typeInput={'base'}
                    type={'password'}
                    placeholder={'Новый пароль'}
                    required={true}
                    value={editData['password']}
                    onChange={setForm}
                />
            </div>

            <div className={styles['edit-form__footer']}>
                <UIButton
                    size={'md'}
                    variant={'primary'}
                    type="submit"
                >
                    Отправить
                </UIButton>

                <UIButton
                    size={'md'}
                    variant={'secondary'}
                    type="submit"
                >
                    Очистить
                </UIButton>
            </div>

        </form>
    );
};