'use client';

import  { type FC, useState} from "react";

import styles from './editUserForm.module.scss';
import { UIInput } from "@shared/ui/ui-input/UIInput.tsx";
import { UIButton } from "@shared/ui/ui-button/UIButton.tsx";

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
        <form className={styles['user-edit-form']}>
            <div className={styles['user-edit-form__inputs']}>
                <UIInput
                    name="username"
                    typeInput={'auth'}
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

            <UIButton
                size={'lg'}
                variant={'primary'}
                type="submit"
            >
                Отправить
            </UIButton>

            <UIButton
                size={'lg'}
                variant={'primary'}
                type="submit"
            >
                Очистить
            </UIButton>
        </form>
    );
};