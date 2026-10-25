import type { Metadata, Viewport } from 'next';

import './globals.css';
import { GameGuardProvider } from '@/components/GameGuard';
import { ThemeProvider } from '@/components/ThemeContext';
import GameSurface from '@/components/GameSurface';




export const metadata: Metadata = {
    title: 'Sudokuzz — Sudoku Variants',
    description:
        'Play Classic, Killer, Diagonal, Alphabet, Windoku and Samurai Sudoku.',

    icons: {
        icon: [
            { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
            { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
            { url: '/favicon.ico', sizes: 'any' },
        ],
        apple: [
            { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
        ],
    },

    manifest: '/site.webmanifest',
};


export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    themeColor: '#000000'
};

// Runs before first paint: puts the saved theme (or the Dark default) on
// <html> so the whole page never flashes in the wrong palette. Only
// 'light' is preserved from storage; anything else (including the removed
// 'mono'/'midnight' values) resolves to Dark.
const THEME_INIT = `try{document.documentElement.dataset.theme=localStorage.getItem('sudoku-theme')==='light'?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" data-theme="dark" suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
            </head>
            <body >
                <ThemeProvider><GameGuardProvider><GameSurface />{children}</GameGuardProvider></ThemeProvider>
            </body>
        </html>
    );
}
