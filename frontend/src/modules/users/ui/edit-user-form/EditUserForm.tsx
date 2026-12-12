import  { type FC, type FormEvent, useState} from "react";

import { UIInput } from "@shared/ui/ui-input/UIInput.tsx";
import { UIButton } from "@shared/ui/ui-button/UIButton.tsx";

import styles from './EditUserForm.module.scss';

interface IEditUserFormProps {
    onCloseModal: () => void;
}

export const EditUserForm: FC<IEditUserFormProps> = ({ onCloseModal }) => {
    const [editData, setEditData] = useState({
        username: '',
        email: '',
        password: '',
        repeatPassword: '',
    });

    const setForm = (fieldName: string, value: string) => {
        setEditData(prevData => ({ ...prevData, [fieldName]: value }));
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        console.log('Отправленные данные:', editData);
    };

    return (
        <form className={styles['edit-form']} onSubmit={handleSubmit}>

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
                    type="button"
                    onClick={onCloseModal}
                >
                    Отменить
                </UIButton>
            </div>

        </form>
    );
};