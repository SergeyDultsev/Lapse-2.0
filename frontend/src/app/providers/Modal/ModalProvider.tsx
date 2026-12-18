import {
    type FC,
    type ReactNode,
    useCallback,
    useMemo,
    useState,
    useEffect
} from 'react';
import { ModalContext } from './ModalContext';

type tModalProviderProps = {
    children: ReactNode;
};

export interface IModalContext {
    isOpen: ReactNode | null;
    openModal: (modal: ReactNode) => void;
    closeModal: () => void;
}

export const ModalProvider: FC<tModalProviderProps> = ({ children }) => {
    const [isOpen, setOpen] = useState<ReactNode | null>(null);

    const openModal = useCallback((modal: ReactNode) => {
        setOpen(modal);
    }, []);

    const closeModal = useCallback(() => {
        setOpen(null);
    }, []);

    const value = useMemo<IModalContext>(() => ({
        isOpen,
        openModal,
        closeModal,
    }), [isOpen, openModal, closeModal]);

    useEffect(() => {
        if (!isOpen) return;

        const escapeKey= (e: KeyboardEvent) => {
            if (e.key === 'Escape') closeModal();
        }

        document.addEventListener('keydown', escapeKey);

        return () => document.removeEventListener('keydown', escapeKey);
    }, [isOpen, closeModal]);

    return (
        <ModalContext.Provider value={value}>
            {children}

            {isOpen && (
                <div
                    className={'modal-overlay'}
                    onClick={closeModal}
                >
                    <div
                        role='dialog'
                        aria-modal='true'
                        onClick={(e) => e.stopPropagation()}
                    >
                        {isOpen}
                    </div>
                </div>
            )}
        </ModalContext.Provider>
    );
};