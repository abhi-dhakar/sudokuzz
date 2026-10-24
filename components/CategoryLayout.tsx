import GameSurface from './GameSurface';
import PageContent from './PageContent';
import Footer from './Footer';
import type { Category } from './Hero';

export default function CategoryLayout({ category, isHome = false }: { category: Category; isHome?: boolean }) {
    return <div className="page tw:flex tw:min-h-screen tw:flex-col">
        <GameSurface category={category} />
        <main className="page-content tw:mx-auto tw:w-full tw:max-w-[1120px] tw:px-5 tw:pt-12 tw:pb-14 tw:sm:px-7 tw:sm:py-16 tw:lg:px-9 tw:lg:pt-[86px] tw:lg:pb-[88px]"><PageContent category={category} isHome={isHome} /></main>
        <Footer />
    </div>;
}
