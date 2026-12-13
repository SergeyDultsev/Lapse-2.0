import  { type FC } from "react";

import { UIInput } from "@shared/ui/ui-input/UIInput.tsx";
import { UIButton } from "@shared/ui/ui-button/UIButton.tsx";
import { useUser } from "@modules/users/hooks/useUser.ts";

import styles from './EditUserForm.module.scss';

interface IEditUserFormProps {
    onCloseModal: () => void;
}

export const EditUserForm: FC<IEditUserFormProps> = ({ onCloseModal }) => {
   const {
       editData,
       setForm,
       handleSubmit,
   } = useUser();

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
                    value={editData['username']}
                    onChange={setForm}
                />
                <UIInput
                    name="email"
                    typeInput={'base'}
                    type={'text'}
                    placeholder={'Почта'}
                    value={editData['email']}
                    onChange={setForm}
                />
                <UIInput
                    name="password"
                    typeInput={'base'}
                    type={'password'}
                    placeholder={'Новый пароль'}
                    value={editData['password']}
                    onChange={setForm}
                />
                <UIInput
                    name="repeatPassword"
                    typeInput={'base'}
                    type={'password'}
                    placeholder={'Повторить новый пароль'}
                    value={editData['repeatPassword']}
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