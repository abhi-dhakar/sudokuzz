import Link from 'next/link';
import { FOCUS_RING, GRADIENT_SURFACE, GRADIENT_TEXT } from './uiClasses';

const PLAY_LINKS: [string, string][] = [
    ['/classic', 'Classic'],
    ['/killer', 'Killer'],
    ['/diagonal', 'Diagonal'],
    ['/alphabet', 'Alphabet'],
    ['/windoku', 'Windoku'],
    ['/samurai', 'Samurai']
];

const LEARN_LINKS: [string, string][] = [
    ['#how-to-play', 'How to play'],
    ['#facts', 'Variant facts'],
    ['#controls', 'Controls & shortcuts'],
    ['#faq', 'FAQ'],
    ['#explore', 'Explore variants']
];

const linkClass = `${FOCUS_RING} tw:group/link tw:inline-flex tw:items-center tw:gap-1.5 tw:rounded-md tw:py-1 tw:text-sm tw:text-(--muted) tw:no-underline tw:transition-[color_.2s,transform_.2s] tw:hover:translate-x-0.5 tw:hover:text-(--text)`;
const headingClass = 'tw:mb-3.5 tw:block tw:text-[11px] tw:font-bold tw:tracking-[1.8px] tw:text-(--muted-2) tw:uppercase';

export default function Footer() {
    return (
        <footer className="site-footer tw:mt-auto tw:bg-(--panel-bg) tw:backdrop-blur-[6px]">
            {/* accent hairline */}
            <div className={`tw:h-px tw:opacity-70 ${GRADIENT_SURFACE}`} aria-hidden="true" />
            <div className="footer-inner tw:mx-auto tw:w-full tw:max-w-[1120px] tw:px-5 tw:pt-12 tw:pb-8 tw:sm:px-7 tw:lg:px-9">
                <div className="tw:grid tw:grid-cols-1 tw:gap-10 tw:min-[640px]:grid-cols-[1.4fr_1fr_1fr] tw:min-[640px]:gap-8 tw:lg:gap-14">
                    {/* Brand */}
                    <div className="footer-brand-block">
                        <Link href="/" className={`nav-logo group tw:group ${FOCUS_RING} tw:inline-flex tw:items-center tw:gap-2.5 tw:rounded-lg tw:no-underline`} aria-label="Sudokuzz home">
                            <img className="logo-mini tw:size-[34px] tw:rounded-[10px] tw:object-contain tw:transition-transform tw:duration-300 tw:ease-out tw:group-hover:rotate-90 tw:group-focus-visible:rotate-90" src="/logo.png" alt="" />
                            <b className={`${GRADIENT_TEXT} tw:text-[22px] tw:font-extrabold tw:tracking-[.4px]`}>Sudokuzz</b>
                        </Link>
                        <p className="tw:mt-4 tw:max-w-[340px] tw:text-sm tw:leading-[1.75] tw:text-(--muted)">
                            Six ways to play Sudoku — Classic, Killer, Diagonal, Alphabet, Windoku and Samurai. A little focus. A fresh perspective.
                        </p>
                        <div className="tw:mt-5 tw:flex tw:flex-wrap tw:gap-2" aria-label="At a glance">
                            {['6 variants', '4 difficulties', 'Grids 4×4 – 16×16', '3 themes'].map((chip) => (
                                <span key={chip} className="tw:rounded-full tw:border tw:border-(--panel-border) tw:bg-(--glass) tw:px-2.5 tw:py-1 tw:text-[11px] tw:font-semibold tw:tracking-[.3px] tw:text-(--muted)">{chip}</span>
                            ))}
                        </div>
                    </div>

                    {/* Play */}
                    <nav aria-label="Play a variant">
                        <span className={headingClass}>Play</span>
                        <ul className="tw:flex tw:flex-col tw:gap-1.5">
                            {PLAY_LINKS.map(([href, label]) => (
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
                    <nav aria-label="Learn Sudoku">
                        <span className={headingClass}>Learn</span>
                        <ul className="tw:flex tw:flex-col tw:gap-1.5">
                            {LEARN_LINKS.map(([href, label]) => (
                                <li key={href}>
                                    <a href={href} className={linkClass}>
                                        {label}
                                        <span aria-hidden="true" className="tw:text-(--accent) tw:opacity-0 tw:transition-opacity tw:duration-200 tw:group-hover/link:opacity-100">→</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                {/* Bottom bar */}
                <div className="footer-bottom tw:mt-11 tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-4 tw:border-t tw:border-(--panel-border) tw:pt-6">
                    <div className="footer-note tw:text-xs tw:leading-relaxed tw:tracking-[.4px] tw:text-(--muted-2)">
                        Sudokuzz &middot; &copy; {new Date().getFullYear()} &middot; Play, learn, and look at the board a little differently.
                    </div>
                    <a href="#gameplay" className={`${FOCUS_RING} ${GRADIENT_SURFACE} tw:inline-flex tw:items-center tw:gap-2 tw:rounded-[10px] tw:px-4 tw:py-2.5 tw:text-[13px] tw:font-bold tw:text-white tw:no-underline tw:shadow-[0_10px_24px_color-mix(in_srgb,var(--accent)_28%,transparent)] tw:transition-[transform_.15s,filter_.15s] tw:hover:-translate-y-0.5 tw:hover:brightness-110`}>
                        Back to the puzzle <span aria-hidden="true">↑</span>
                    </a>
                </div>
            </div>
        </footer>
    );
}
