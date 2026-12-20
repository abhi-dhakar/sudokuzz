import localFont from 'next/font/local';
import type { ReactNode } from 'react';

import '@/app/globals.css';
import { GameGuardProvider } from '@/components/GameGuard';
import { ThemeProvider } from '@/components/ThemeContext';
import GameSurface from '@/components/GameSurface';
import { I18nProvider } from '@/components/I18nProvider';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import { getDictionary } from '@/lib/i18n';
import { HTML_LANG, type Locale } from '@/lib/i18n/config';

/**
 * Locally compiled Inter (Latin, variable weight). It is preloaded by
 * next/font and always paired with a script-aware system fallback stack in
 * globals.css, so Japanese copy renders with native system fonts while Latin
 * text keeps the bundled face.
 */
const inter = localFont({
    src: '../app/fonts/inter-latin-wght-normal.woff2',
    variable: '--font-inter',
    weight: '100 900',
    display: 'swap',
    fallback: ['Segoe UI', 'system-ui', 'Hiragino Sans', 'Yu Gothic', 'Noto Sans JP', 'sans-serif'],
    adjustFontFallback: false,
});

// Runs before first paint: puts the saved theme (or the Dark default) on
// <html> so the whole page never flashes in the wrong palette. Only
// 'light' is preserved from storage; anything else (including the removed
// 'mono'/'midnight' values) resolves to Dark.
const THEME_INIT = `(()=>{let t='dark';try{if(localStorage.getItem('sudoku-theme')==='light')t='light'}catch(e){}document.documentElement.dataset.theme=t})();`;

/**
 * Shared document shell for every locale. Each locale lives in its own root
 * layout (App Router route groups), which is what lets the server render the
 * correct `lang` attribute for crawlers and screen readers.
 */
export default function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
    const dictionary = getDictionary(locale);

    return (
        <html lang={HTML_LANG[locale]} className={inter.variable} data-theme="dark" suppressHydrationWarning>
            <head>
                <script
                    async
                    src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9024291771786234"
                    crossOrigin="anonymous"
                />
                <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
            </head>
            <body>
                <a className="skip-link" href="#main-content">{dictionary.nav.skipToMain}</a>
                <I18nProvider locale={locale} dictionary={dictionary}>
                    <ThemeProvider>
                        <GameGuardProvider>
                            <GameSurface />
                            {children}
                        </GameGuardProvider>
                    </ThemeProvider>
                    <GoogleAnalytics locale={locale} />
                </I18nProvider>
            </body>
        </html>
    );
}
