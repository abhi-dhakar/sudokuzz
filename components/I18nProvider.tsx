'use client';

import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { localePath, type Locale } from '@/lib/i18n/config';
import type { Dictionary } from '@/lib/i18n/types';

type I18nValue = {
    locale: Locale;
    /** Translated UI dictionary for the active locale. */
    t: Dictionary;
    /** Build a URL for a canonical (unprefixed) path in the active locale. */
    href: (path: string) => string;
};

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ locale, dictionary, children }: {
    locale: Locale;
    dictionary: Dictionary;
    children: ReactNode;
}) {
    const value = useMemo<I18nValue>(() => ({
        locale,
        t: dictionary,
        href: (target: string) => localePath(locale, target),
    }), [locale, dictionary]);

    return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
    const value = useContext(I18nContext);
    if (!value) throw new Error('useI18n must be used inside <I18nProvider>');
    return value;
}
