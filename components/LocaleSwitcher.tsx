'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LOCALES, LOCALE_LABELS, LOCALE_SHORT, localePath, parsePath, type Locale } from '@/lib/i18n/config';
import { useI18n } from './I18nProvider';
import { requestGameSnapshot } from '@/lib/gameSnapshot';
import { FOCUS_RING } from './uiClasses';

function CountryFlag({ locale }: { locale: Locale }) {
    const common = { stroke: '#00000022', strokeWidth: 0.6 };

    return (
        <svg
            aria-hidden="true"
            className="tw:inline-block tw:h-[14px] tw:w-5 tw:shrink-0 tw:rounded-[2px] tw:align-middle"
            viewBox="0 0 24 16"
            xmlns="http://www.w3.org/2000/svg"
        >
            {locale === 'en' && <>
                <rect width="24" height="16" fill="#fff" />
                {[0, 2.46, 4.92, 7.38, 9.84, 12.3, 14.76].map((y) => <rect key={y} y={y} width="24" height="1.23" fill="#b22234" />)}
                <rect width="10.5" height="8.6" fill="#3c3b6e" />
                {[1.6, 4.1, 6.6, 9.1].map((x) => [1.5, 4, 6.5].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="0.35" fill="#fff" />))}
            </>}
            {locale === 'de' && <>
                <rect width="24" height="5.34" fill="#000" />
                <rect y="5.33" width="24" height="5.34" fill="#d00" />
                <rect y="10.66" width="24" height="5.34" fill="#ffce00" />
            </>}
            {locale === 'fr' && <>
                <rect width="8" height="16" fill="#0055a4" />
                <rect x="8" width="8" height="16" fill="#fff" />
                <rect x="16" width="8" height="16" fill="#ef4135" />
            </>}
            {locale === 'es' && <>
                <rect width="24" height="4" fill="#aa151b" />
                <rect y="4" width="24" height="8" fill="#f1bf00" />
                <rect y="12" width="24" height="4" fill="#aa151b" />
                <path d="M7.2 6.2h1.1v3.5H7.2zM7 6h1.5v.45H7z" fill="#aa151b" />
            </>}
            {locale === 'ja' && <>
                <rect width="24" height="16" fill="#fff" />
                <circle cx="12" cy="8" r="4.4" fill="#bc002d" />
            </>}
            <rect x="0.3" y="0.3" width="23.4" height="15.4" rx="1.2" fill="none" {...common} />
        </svg>
    );
}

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
                <CountryFlag locale={locale} />
                <span aria-hidden="true" className="tw:max-[360px]:hidden">{LOCALE_SHORT[locale]}</span>
                <span className="tw:sr-only">{t.nav.language}</span>
            </summary>
            <div className="locale-menu tw:absolute tw:top-full tw:right-0 tw:z-40 tw:mt-2 tw:min-w-[168px] tw:overflow-hidden tw:rounded-xl tw:border tw:border-(--panel-border) tw:bg-(--bg) tw:p-1 tw:shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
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
                                    <span className="tw:flex tw:items-center tw:gap-2">
                                        <CountryFlag locale={item} />
                                        <span>{LOCALE_LABELS[item]}</span>
                                    </span>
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
