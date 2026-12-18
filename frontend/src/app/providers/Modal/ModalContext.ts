import { createContext } from "react";
import type { IModalContext } from "@app/providers/Modal/ModalProvider.tsx";

export const ModalContext = createContext<IModalContext | null>(null);