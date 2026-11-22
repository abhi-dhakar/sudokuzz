import PageContent from './PageContent';
import HomeContent from './HomeContent';
import Footer from './Footer';
import type { Category } from './Hero';
import type { Locale } from '@/lib/i18n/config';

export default function CategoryLayout({ locale, category, isHome = false }: {
    locale: Locale;
    category: Category;
    isHome?: boolean;
}) {
    const path = isHome ? '/' : `/${category}`;
    return <div className="page tw:flex tw:min-h-screen tw:flex-col">
        <main id="main-content" tabIndex={-1} className="page-content tw:mx-auto tw:w-full tw:max-w-[1120px] tw:px-5 tw:pt-12 tw:pb-14 tw:sm:px-7 tw:sm:py-16 tw:lg:px-9 tw:lg:pt-[86px] tw:lg:pb-[88px]">{isHome ? <HomeContent locale={locale} /> : <PageContent locale={locale} category={category} />}</main>
        <Footer locale={locale} path={path} />
    </div>;
}
