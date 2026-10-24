'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Theme = 'midnight' | 'light' | 'forest' | 'sunset' | 'mono';

export const THEMES: Theme[] = ['midnight','mono', 'light', 'forest', 'sunset' ];

export const THEME_LABELS: Record<Theme, string> = {
    midnight: 'Midnight',
    light: 'Light',
    forest: 'Forest',
    sunset: 'Sunset',
    mono: 'Mono'
};

// Four-stop preview gradient per theme (same colours as the original design)
export const THEME_PREVIEWS: Record<Theme, string> = {
    midnight: '#070a14, #1d2a57, #5b8cff, #8b6bff',
    light: '#f0f3fa, #d5e0ff, #3b7aff, #7554e8',
    forest: '#061812, #0f3d2a, #2ecf8b, #4ca3ff',
    sunset: '#1a0b14, #4d1a2e, #ff7a5c, #ffb84a',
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
