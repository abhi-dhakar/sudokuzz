import type { Metadata, Viewport } from 'next';

import './globals.css';
import { GameGuardProvider } from '@/components/GameGuard';
import { ThemeProvider } from '@/components/ThemeContext';



export const metadata: Metadata = {
    title: 'Sudokuzz — Sudoku Variants',
    description: 'Play Classic, Killer, Diagonal, Alphabet, Windoku and Samurai Sudoku. Light and dark themes, dynamic gameplay on every category page.'
};

export const viewport: Viewport = {
    themeColor: '#070a14'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" >
            <body >
                <ThemeProvider><GameGuardProvider>{children}</GameGuardProvider></ThemeProvider>
            </body>
        </html>
    );
}
