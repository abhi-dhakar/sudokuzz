'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Theme = 'midnight' | 'light' | 'mono';

export const THEMES: Theme[] = ['midnight', 'light', 'mono'];

export const THEME_LABELS: Record<Theme, string> = {
    midnight: 'Midnight',
    light: 'Light',
    mono: 'Mono'
};

// Four-stop preview gradient per theme (same colours as the theme tokens)
export const THEME_PREVIEWS: Record<Theme, string> = {
    midnight: '#070a14, #1d2a57, #5b8cff, #8b6bff',
    light: '#f0f3fa, #d5e0ff, #3b7aff, #7554e8',
    mono: '#0a0a0a, #222, #888, #bbb'
};

type ThemeCtx = {
    theme: Theme;
    setTheme: (t: Theme) => void;
};

const ThemeContext = createContext<ThemeCtx | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setThemeState] = useState<Theme>('midnight'); // default: dark theme

    useEffect(() => {
        try {
            const saved = localStorage.getItem('sudoku-theme') as Theme | null;
            if (saved && THEMES.includes(saved)) {
                const frame = requestAnimationFrame(() => setThemeState(saved));
                return () => cancelAnimationFrame(frame);
            }
        } catch {}
    }, []);

    const setTheme = (t: Theme) => {
        setThemeState(t);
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
