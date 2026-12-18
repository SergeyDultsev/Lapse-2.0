import * as React from "react";

import { BrowserRouter } from 'react-router';
import { QueryProvider } from "@app/providers/QueryProvider.tsx";
import { RefresherProvider } from "@app/providers/RefreshProvider.tsx";
import { ThemeProvider } from "@app/providers/ThemeProvider.tsx";
import { ModalProvider } from "@app/providers/Modal/ModalProvider.tsx";

export const RootProviders = ({ children }: { children: React.ReactNode }) => (
    <BrowserRouter basename="/">
        <QueryProvider>
            <ThemeProvider>
                <ModalProvider>
                    <RefresherProvider />
                    {children}
                </ModalProvider>
            </ThemeProvider>
        </QueryProvider>
    </BrowserRouter>
)