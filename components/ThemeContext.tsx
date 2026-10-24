'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Theme = 'dark' | 'light';

export const THEMES: Theme[] = ['dark', 'light'];

export const THEME_LABELS: Record<Theme, string> = {
    dark: 'Dark',
    light: 'Light'
};

// Four-stop preview gradient per theme (same colours as the theme tokens)
export const THEME_PREVIEWS: Record<Theme, string> = {
    dark: '#000000, #161616, #6e6e6e, #f5f5f5',
    light: '#f0f3fa, #d5e0ff, #3b7aff, #7554e8'
};

type ThemeCtx = {
    theme: Theme;
    setTheme: (t: Theme) => void;
};

const ThemeContext = createContext<ThemeCtx | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
    // Default theme: Dark. The pre-paint script in the root layout has
    // already put the saved theme on <html data-theme>, so read it back
    // as the initial state (falls back to Dark on the server/first paint).
    // Saved values from removed themes ('mono', 'midnight') are not in
    // THEMES, so they safely fall back to Dark as well.
    const [theme, setThemeState] = useState<Theme>(() => {
        if (typeof document !== 'undefined') {
            const applied = document.documentElement.dataset.theme as Theme | undefined;
            if (applied && THEMES.includes(applied)) return applied;
        }
        return 'dark';
    });

    // Themes apply to the WHOLE page (game, learning content and footer),
    // so the active theme lives on <html>, where the design tokens in
    // globals.css are defined -- not just on the game shell.
    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    const setTheme = (t: Theme) => {
        setThemeState(t);
        document.documentElement.dataset.theme = t;
        try { localStorage.setItem('sudoku-theme', t); } catch {}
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
