import { createContext, type FC, type ReactNode, useContext, useEffect, useState } from "react";

const THEME_STORAGE_KEY = 'theme-storage';

type tTheme = 'light' | 'dark' | 'system';

export const themeNames: Record<tTheme, string> = {
    light: 'Светлая',
    dark: 'Темная',
    system: 'Системная',
} as const;

type tThemeContextValue = {
    theme: tTheme;
    setTheme: (theme: tTheme) => void;
    toggleTheme: () => void;
}

const isTheme = (theme: tTheme) => {
    return theme === 'light' || theme === 'dark' || theme === 'system';
};

const ThemeContext = createContext<tThemeContextValue | null>(null)

export const useTheme = () => {
    const theme = useContext(ThemeContext);
    if (!theme) return;
    return theme;
}

export const ThemeProvider: FC = ({ children }: { children: ReactNode }) => {
    const [theme, setTheme] = useState<tTheme>('system');
    const [isMounted, setIsMounted] = useState(false);

    const toggleTheme = () => {
        setTheme((prevTheme) => {
            if (prevTheme === 'dark') return 'light';
            if (prevTheme === 'light') return 'dark';

            return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'light' : 'dark';
        })
    }

    useEffect(() => {
        const currentTheme: tTheme = localStorage.getItem(THEME_STORAGE_KEY);

        if (isTheme(currentTheme)) {
            setTheme(currentTheme);
        } else  {
            localStorage.setItem(THEME_STORAGE_KEY, 'system');
            setTheme('system');
        }

        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (!isMounted) return;

        localStorage.setItem(THEME_STORAGE_KEY, theme);

        if (theme === 'system') {
            document.documentElement.removeAttribute('data-theme');
            return;
        }

        document.documentElement.setAttribute('data-theme', theme);
    }, [theme, isMounted]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
            { children }
        </ThemeContext.Provider>
    );
}