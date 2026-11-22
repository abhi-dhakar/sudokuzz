import Link from 'next/link';
import Image from 'next/image';
import CookieSettingsButton from './CookieSettingsButton';
import { FOCUS_RING, ACCENT_SURFACE, GRADIENT_TEXT } from './uiClasses';
import { CATEGORIES, LOCALES, LOCALE_LABELS, localePath, type Locale } from '@/lib/i18n/config';
import { format, getDictionary } from '@/lib/i18n';

const linkClass = `${FOCUS_RING} tw:group/link tw:inline-flex tw:items-center tw:gap-1.5 tw:rounded-md tw:py-1 tw:text-sm tw:text-(--muted) tw:no-underline tw:transition-[color_.2s,transform_.2s] tw:hover:translate-x-0.5 tw:hover:text-(--text)`;
const headingClass = 'tw:mb-3.5 tw:block tw:text-[11px] tw:font-bold tw:tracking-[1.8px] tw:text-(--muted-2) tw:uppercase';
const languageLink = `${FOCUS_RING} tw:inline-flex tw:min-h-8 tw:items-center tw:rounded-md tw:px-1.5 tw:py-0.5 tw:text-sm tw:text-(--muted) tw:no-underline tw:hover:text-(--text)`;

export default function Footer({ locale, path = '/' }: { locale: Locale; path?: string }) {
    const t = getDictionary(locale).footer;
    const playLinks = CATEGORIES.map((category) => [localePath(locale, `/${category}`), t.links[category]] as const);
    const learnLinks: [string, string][] = [
        ['#how-to-play', t.links.howToPlay],
        ['#facts', t.links.facts],
        ['#controls', t.links.controls],
        ['#faq', t.links.faq],
        ['#explore', t.links.explore],
    ];
    const companyLinks: [string, string][] = [
        [localePath(locale, '/about'), t.links.about],
        [localePath(locale, '/privacy'), t.links.privacy],
        [localePath(locale, '/terms'), t.links.terms],
        [localePath(locale, '/cookie-policy'), t.links.cookies],
        [localePath(locale, '/contact'), t.links.contact],
    ];

    return (
        <footer className="site-footer tw:mt-auto tw:bg-(--panel-bg) tw:backdrop-blur-[6px]">
            {/* accent hairline */}
            <div className={`tw:h-px tw:opacity-70 ${ACCENT_SURFACE}`} aria-hidden="true" />
            <div className="footer-inner tw:mx-auto tw:w-full tw:max-w-[1120px] tw:px-5 tw:pt-12 tw:pb-8 tw:sm:px-7 tw:lg:px-9">
                <div className="tw:grid tw:grid-cols-1 tw:gap-10 tw:min-[640px]:grid-cols-[1.4fr_1fr_1fr] tw:min-[640px]:gap-8 tw:lg:grid-cols-[1.35fr_1fr_1fr_1fr] tw:lg:gap-10">
                    {/* Brand */}
                    <div className="footer-brand-block">
                        <Link href={localePath(locale, '/')} className={`nav-logo group tw:group ${FOCUS_RING} tw:inline-flex tw:items-center tw:gap-2.5 tw:rounded-lg tw:no-underline`} aria-label={getDictionary(locale).nav.home}>
                            <Image className="logo-mini tw:size-[34px] tw:rounded-[10px] tw:object-contain tw:transition-transform tw:duration-300 tw:ease-out tw:group-hover:rotate-90 tw:group-focus-visible:rotate-90" src="/logo.png" width={1254} height={1254} sizes="34px" alt="" />
                            <b className={`${GRADIENT_TEXT} tw:text-[22px] tw:font-extrabold tw:tracking-[.4px]`}>Sudokuzz</b>
                        </Link>
                        <p className="tw:mt-4 tw:max-w-[340px] tw:text-sm tw:leading-[1.75] tw:text-(--muted)">
                            {t.blurb}
                        </p>
                        <div className="tw:mt-5 tw:flex tw:flex-wrap tw:gap-2" aria-label={t.atAGlance}>
                            {t.chips.map((chip) => (
                                <span key={chip} className="tw:rounded-full tw:border tw:border-(--panel-border) tw:bg-(--glass) tw:px-2.5 tw:py-1 tw:text-[11px] tw:font-semibold tw:tracking-[.3px] tw:text-(--muted)">{chip}</span>
                            ))}
                        </div>
                    </div>

                    {/* Play */}
                    <nav aria-label={t.playAria}>
                        <span className={headingClass}>{t.play}</span>
                        <ul className="tw:flex tw:flex-col tw:gap-1.5">
                            {playLinks.map(([href, label]) => (
                                <li key={href}>
                                    <Link href={href} className={linkClass}>
                                        {label}
                                        <span aria-hidden="true" className="tw:text-(--accent) tw:opacity-0 tw:transition-opacity tw:duration-200 tw:group-hover/link:opacity-100">→</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Learn */}
                    <nav aria-label={t.learnAria}>
                        <span className={headingClass}>{t.learn}</span>
                        <ul className="tw:flex tw:flex-col tw:gap-1.5">
                            {learnLinks.map(([href, label]) => (
                                <li key={href}>
                                    <a href={href} className={linkClass}>
                                        {label}
                                        <span aria-hidden="true" className="tw:text-(--accent) tw:opacity-0 tw:transition-opacity tw:duration-200 tw:group-hover/link:opacity-100">→</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Company */}
                    <nav aria-label={t.companyAria}>
                        <span className={headingClass}>{t.company}</span>
                        <ul className="tw:flex tw:flex-col tw:gap-1.5">
                            {companyLinks.map(([href, label]) => (
                                <li key={href}>
                                    <Link href={href} className={linkClass}>
                                        {label}
                                        <span aria-hidden="true" className="tw:text-(--accent) tw:opacity-0 tw:transition-opacity tw:duration-200 tw:group-hover/link:opacity-100">→</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                {/* Language links: one crawlable link per locale for the current page */}
                <nav aria-label={t.languages} className="footer-languages tw:mt-9 tw:flex tw:flex-wrap tw:items-center tw:gap-x-1 tw:gap-y-1 tw:border-t tw:border-(--panel-border) tw:pt-5">
                    <span className={`${headingClass} tw:mb-0 tw:mr-2`}>{t.languages}</span>
                    {LOCALES.map((item) => (
                        <Link
                            key={item}
                            href={localePath(item, path)}
                            hrefLang={item}
                            lang={item}
                            aria-current={item === locale ? 'true' : undefined}
                            className={`${languageLink} ${item === locale ? 'tw:font-semibold tw:text-(--text)' : ''}`}
                        >
                            {LOCALE_LABELS[item]}
                        </Link>
                    ))}
                </nav>

                {/* Bottom bar */}
                <div className="footer-bottom tw:mt-8 tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-4 tw:border-t tw:border-(--panel-border) tw:pt-6">
                    <div className="footer-note tw:flex tw:flex-wrap tw:items-center tw:gap-3 tw:text-xs tw:leading-relaxed tw:tracking-[.4px] tw:text-(--muted-2)">
                        <span>{format(t.copyright, { year: new Date().getFullYear() })}</span>
                        <CookieSettingsButton locale={locale} />
                    </div>
                    <a href="#gameplay" className={`${FOCUS_RING} ${ACCENT_SURFACE} tw:inline-flex tw:items-center tw:gap-2 tw:rounded-[10px] tw:px-4 tw:py-2.5 tw:text-[13px] tw:font-bold tw:text-white tw:no-underline tw:shadow-[0_10px_24px_color-mix(in_srgb,var(--accent)_28%,transparent)] tw:transition-[transform_.15s,filter_.15s] tw:hover:-translate-y-0.5 tw:hover:brightness-110`}>
                        {t.backToPuzzle} <span aria-hidden="true">↑</span>
                    </a>
                </div>
            </div>
        </footer>
    );
}
