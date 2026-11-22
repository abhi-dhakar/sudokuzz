import Link from 'next/link';
import Footer from './Footer';
import ContactForm from './ContactForm';
import { getDictionary, getLegalContent } from '@/lib/i18n';
import { LEGAL_PAGE_PATHS, localePath, type LegalPage, type Locale } from '@/lib/i18n/config';

/**
 * Shared layout for the static information pages (About, Privacy Policy,
 * Terms of Service, Cookie Policy, Contact). Server-rendered and fully
 * localized; the contact page adds the Web3Forms contact form.
 */
export default function LegalPage({ locale, page }: { locale: Locale; page: LegalPage }) {
    const dict = getDictionary(locale);
    const legal = getLegalContent(locale);
    const content = legal.pages[page];
    const guide = dict.guide;
    const path = LEGAL_PAGE_PATHS[page];

    return (
        <div className="page tw:flex tw:min-h-screen tw:flex-col">
            <main id="main-content" tabIndex={-1} className="page-content tw:mx-auto tw:w-full tw:max-w-[1120px] tw:px-5 tw:pt-6 tw:pb-14 tw:sm:px-7 tw:sm:pt-8 tw:sm:pb-16 tw:lg:px-9 tw:lg:pt-10 tw:lg:pb-[88px]">
                <article className="legal-page tw:text-(--text)" aria-labelledby="legal-title">
                    <nav aria-label={guide.breadcrumbLabel} className="learn-breadcrumb tw:mb-6 tw:leading-5 tw:text-[12px] tw:text-(--muted)">
                        <ol className="tw:inline-flex tw:max-w-full tw:list-none tw:flex-wrap tw:items-center tw:gap-x-2 tw:gap-y-1">
                            <li className="tw:shrink-0">
                                <Link href={localePath(locale, '/')} className="tw:inline-block tw:whitespace-nowrap tw:text-(--accent) tw:no-underline tw:hover:text-(--text)">
                                    {guide.breadcrumbHome}
                                </Link>
                            </li>
                            <li aria-hidden="true" className="tw:shrink-0 tw:text-(--muted-2)">/</li>
                            <li aria-current="page" className="tw:min-w-0 tw:break-words tw:font-medium tw:text-(--text)">{content.heading}</li>
                        </ol>
                    </nav>

                    <header>
                        <h1 id="legal-title" className="tw:max-w-[890px] tw:text-[32px] tw:leading-[1.25] tw:font-semibold tw:tracking-[-1px] tw:sm:text-[38px] tw:lg:text-[45px] tw:lg:tracking-[-1.65px]">
                            {content.heading}
                        </h1>
                        <p className="tw:mt-6 tw:max-w-[780px] tw:text-[15px] tw:leading-[1.85] tw:text-(--muted) tw:sm:text-base tw:sm:leading-[1.9]">
                            {content.intro}
                        </p>
                    </header>

                    {page === 'contact' && (
                        <div className="tw:mt-10 tw:max-w-[640px]">
                            <ContactForm locale={locale} copy={legal.contactForm} />
                        </div>
                    )}

                    {content.sections.map((section) => (
                        <section key={section.heading} className="tw:mt-10 tw:max-w-[780px]">
                            <h2 className="tw:text-[20px] tw:font-semibold tw:tracking-[-.4px] tw:sm:text-[24px]">
                                {section.heading}
                            </h2>
                            {section.paragraphs.map((paragraph, index) => (
                                <p key={index} className="tw:mt-3 tw:text-[15px] tw:leading-[1.85] tw:text-(--muted) tw:sm:text-base tw:sm:leading-[1.9]">
                                    {paragraph}
                                </p>
                            ))}
                        </section>
                    ))}
                </article>
            </main>
            <Footer locale={locale} path={path} />
        </div>
    );
}
