'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LOCALES, LOCALE_LABELS, LOCALE_SHORT, localePath, parsePath, type Locale } from '@/lib/i18n/config';
import { useI18n } from './I18nProvider';
import { requestGameSnapshot } from '@/lib/gameSnapshot';
import { FOCUS_RING } from './uiClasses';

/**
 * Compact language selector for the navbar. Built on <details>/<summary> so it
 * is keyboard operable and works without JavaScript; each entry is a real link
 * to the equivalent page in that language (crawlable, and it keeps the
 * player on the same puzzle variant).
 */
export default function LocaleSwitcher() {
    const { locale, t } = useI18n();
    const pathname = usePathname() ?? '/';
    const { path } = parsePath(pathname);

    return (
        <details className="locale-switcher tw:relative tw:shrink-0">
            <summary
                className={`${FOCUS_RING} locale-summary tw:flex tw:h-8 tw:cursor-pointer tw:list-none tw:items-center tw:gap-1.5 tw:rounded-lg tw:border tw:border-(--stroke) tw:bg-(--glass) tw:px-2 tw:text-[11px] tw:font-bold tw:text-(--text) tw:transition-[.15s] tw:hover:border-(--accent) tw:[&::-webkit-details-marker]:hidden tw:max-[720px]:h-[38px] tw:max-[720px]:rounded-xl`}
                title={t.nav.languageHint}
            >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18-2.5-2.6-2.5-15.4 0-18Z" />
                </svg>
                <span aria-hidden="true" className="tw:max-[360px]:hidden">{LOCALE_SHORT[locale]}</span>
                <span className="tw:sr-only">{t.nav.language}</span>
            </summary>
            <div className="locale-menu tw:absolute tw:top-full tw:right-0 tw:z-40 tw:mt-2 tw:min-w-[168px] tw:overflow-hidden tw:rounded-xl tw:border tw:border-(--panel-border) tw:bg-(--panel-bg) tw:p-1 tw:shadow-[0_18px_40px_rgba(0,0,0,0.45)] tw:backdrop-blur-[12px]">
                <ul className="tw:flex tw:flex-col">
                    {LOCALES.map((item: Locale) => {
                        const active = item === locale;
                        return (
                            <li key={item}>
                                <Link
                                    href={localePath(item, path)}
                                    hrefLang={item}
                                    lang={item}
                                    aria-current={active ? 'true' : undefined}
                                    onClick={(event) => {
                                        // Closing the menu keeps soft navigations tidy.
                                        event.currentTarget.closest('details')?.removeAttribute('open');
                                        // A different locale lives in a different root
                                        // layout, so hand the current puzzle over to the
                                        // next document instead of losing it.
                                        if (!active) requestGameSnapshot();
                                    }}
                                    className={`${FOCUS_RING} locale-option tw:flex tw:min-h-9 tw:items-center tw:justify-between tw:gap-3 tw:rounded-lg tw:px-2.5 tw:py-1.5 tw:text-[13px] tw:no-underline ${active ? 'tw:bg-(--glass) tw:font-semibold tw:text-(--text)' : 'tw:text-(--muted) tw:hover:bg-(--glass) tw:hover:text-(--text)'}`}
                                >
                                    <span>{LOCALE_LABELS[item]}</span>
                                    {active && <span aria-hidden="true" className="tw:text-(--accent)">✓</span>}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </details>
    );
}
