import type { Metadata, Viewport } from 'next';

import './globals.css';
import { GameGuardProvider } from '@/components/GameGuard';
import { ThemeProvider } from '@/components/ThemeContext';
import GameSurface from '@/components/GameSurface';



export const metadata: Metadata = {
    title: 'Sudokuzz — Sudoku Variants',
    description: 'Play Classic, Killer, Diagonal, Alphabet, Windoku and Samurai Sudoku. Light and dark themes, dynamic gameplay on every category page.'
};

export const viewport: Viewport = {
    themeColor: '#0a0a0a'
};

// Runs before first paint: puts the saved theme (or the Mono default) on
// <html> so the whole page never flashes in the wrong palette.
const THEME_INIT = `try{var t=localStorage.getItem('sudoku-theme');document.documentElement.dataset.theme=['midnight','light','mono'].indexOf(t)>=0?t:'mono'}catch(e){document.documentElement.dataset.theme='mono'}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" data-theme="mono" suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
            </head>
            <body >
                <ThemeProvider><GameGuardProvider><GameSurface />{children}</GameGuardProvider></ThemeProvider>
            </body>
        </html>
    );
}
