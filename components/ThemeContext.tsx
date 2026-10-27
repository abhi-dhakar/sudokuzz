'use client';

import { createContext, useContext, useSyncExternalStore, type ReactNode } from 'react';

export type Theme = 'dark' | 'light';

export const THEMES: Theme[] = ['dark', 'light'];

export const THEME_LABELS: Record<Theme, string> = {
    dark: 'Dark',
    light: 'Light'
};

// Four-stop preview gradient per theme (same colours as the theme tokens)
export const THEME_PREVIEWS: Record<Theme, string> = {
    dark: '#000000, #161616, #6e6e6e, #f5f5f5',
    light: '#f6f8f6, #dcfce7, #15803d, #166534'
};

type ThemeCtx = {
    theme: Theme;
    setTheme: (t: Theme) => void;
};

const ThemeContext = createContext<ThemeCtx | null>(null);
const THEME_CHANGE_EVENT = 'sudokuzz:theme-change';

function subscribeTheme(onStoreChange: () => void) {
    window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);
    return () => window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
}

function getThemeSnapshot(): Theme {
    const applied = document.documentElement.dataset.theme as Theme | undefined;
    return applied && THEMES.includes(applied) ? applied : 'dark';
}

// Server rendering and hydration must use the same snapshot. Once hydrated,
// useSyncExternalStore reads the pre-paint value already applied to <html>.
function getServerThemeSnapshot(): Theme {
    return 'dark';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
    const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);

    // Themes apply to the whole page via root design tokens. Update that
    // external store synchronously and notify all theme consumers.
    const setTheme = (t: Theme) => {
        document.documentElement.dataset.theme = t;
        try { localStorage.setItem('sudoku-theme', t); } catch {}
        window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
    };

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme(): ThemeCtx {
    const ctx = useContext(ThemeContext);
    if (!ctx) {
        throw new Error('useTheme must be used inside a ThemeProvider');
    }
    return ctx;
}
