import { useContext } from "react";
import type { IModalContext } from "@app/providers/Modal/ModalProvider.tsx";
import { ModalContext } from "@app/providers/Modal/ModalContext.ts";

export const useModal = (): IModalContext => {
    const modal = useContext(ModalContext) as IModalContext | null;
    if (!modal) {
        throw new Error('useModal error');
    }
    return modal;
};