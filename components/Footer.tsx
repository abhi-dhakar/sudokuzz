import Link from 'next/link';
import { FOCUS_RING, GRADIENT_TEXT } from './uiClasses';

export default function Footer() {
    return (
        <footer className="site-footer tw:mt-auto tw:border-t tw:border-(--stroke) tw:bg-(--panel-bg) tw:px-4 tw:py-[26px] tw:backdrop-blur-[6px] tw:max-[720px]:py-[34px]">
            <div className="footer-inner tw:mx-auto tw:flex tw:max-w-[900px] tw:flex-col tw:items-center tw:gap-3 tw:text-center">
                <div className={`footer-brand tw:text-xl tw:font-extrabold tw:tracking-[.5px] ${GRADIENT_TEXT}`}>Sudokuzz</div>
                <nav className="footer-nav tw:flex tw:flex-wrap tw:justify-center tw:gap-4">
                    {[
                        ['/', 'Home'],
                        ['/classic', 'Classic'],
                        ['/killer', 'Killer'],
                        ['/diagonal', 'Diagonal'],
                        ['/alphabet', 'Alphabet'],
                        ['/windoku', 'Windoku'],
                        ['/samurai', 'Samurai']
                    ].map(([href, label]) => (
                        <Link
                            key={href}
                            href={href}
                            className={`${FOCUS_RING} tw:border-b tw:border-transparent tw:text-[13px] tw:text-(--text) tw:no-underline tw:opacity-80 tw:transition-[.2s] tw:hover:border-(--accent) tw:hover:opacity-100`}
                        >
                            {label}
                        </Link>
                    ))}
                </nav>
                <div className="footer-note tw:text-[11px] tw:tracking-[.5px] tw:text-(--muted-2)">
                    Sudokuzz &middot; {new Date().getFullYear()} &middot; A little focus. A fresh perspective.
                </div>
            </div>
        </footer>
    );
}
