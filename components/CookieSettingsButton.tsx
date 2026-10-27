'use client';

import { isAnalyticsConfigured } from '@/lib/analytics';
import type { Locale } from '@/lib/i18n/config';
import { FOCUS_RING } from './uiClasses';

const LABELS: Record<Locale, string> = {
    en: 'Cookie Settings',
    de: 'Cookie-Einstellungen',
    fr: 'Paramètres des cookies',
    es: 'Configuración de cookies',
    ja: 'Cookie設定',
};

export default function CookieSettingsButton({ locale }: { locale: Locale }) {
    if (!isAnalyticsConfigured()) return null;

    return (
        <button
            type="button"
            className={`${FOCUS_RING} tw:cursor-pointer tw:rounded tw:text-xs tw:text-(--muted-2) tw:underline tw:decoration-dotted tw:underline-offset-2 tw:transition-colors tw:hover:text-(--text)`}
            onClick={() => window.dispatchEvent(new Event('sudokuzz:open-cookie-settings'))}
        >
            {LABELS[locale] || 'Cookie Settings'}
        </button>
    );
}
