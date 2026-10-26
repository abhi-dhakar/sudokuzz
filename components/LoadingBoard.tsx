import { useI18n } from './I18nProvider';
import { format } from '@/lib/i18n/format';

/**
 * First-load animation: a mini 9×9 Sudoku board whose digits pop in along a
 * diagonal wave while a highlight sweeps across the grid — CSS-only (the
 * `loaderCell` / `loaderDigit` / `loaderDot` keyframes live in globals.css),
 * themed via the shared design tokens, and static under
 * `prefers-reduced-motion` (the global rule there disables animations).
 * Digits come from a valid solved pattern; blank cells stay blank.
 */
const SOLUTION = Array.from({ length: 81 }, (_, i) => {
    const r = Math.floor(i / 9), c = i % 9;
    return (3 * (r % 3) + Math.floor(r / 3) + c) % 9 + 1;
});

// Deterministic, puzzle-like spread of givens (~60% of cells filled).
const isGiven = (i: number) => ((i * 37 + 11) % 10) < 6;

export default function LoadingBoard({ name }: { name: string }) {
    const { t } = useI18n();
    const label = format(t.loading.preparing, { name });
    return (
        <div className="loading-board tw:flex tw:flex-col tw:items-center tw:gap-6" role="status" aria-label={label}>
            <div className="tw:relative tw:w-[min(66vw,280px)] tw:overflow-hidden tw:rounded-[14px] tw:border-[3px] tw:border-(--line-hard) tw:bg-(--board-bg) tw:shadow-[0_30px_70px_rgba(0,0,0,0.45)] tw:sm:w-[300px]" aria-hidden="true">
                <div className="tw:grid tw:grid-cols-9">
                    {SOLUTION.map((digit, i) => {
                        const r = Math.floor(i / 9), c = i % 9;
                        const delay = `${(r + c) * 85}ms`;
                        const right = c === 8 ? 'tw:border-r-0' : c % 3 === 2 ? 'tw:border-r-2 tw:border-r-(--line-hard)' : 'tw:border-r tw:border-r-(--line-soft)';
                        const bottom = r === 8 ? 'tw:border-b-0' : r % 3 === 2 ? 'tw:border-b-2 tw:border-b-(--line-hard)' : 'tw:border-b tw:border-b-(--line-soft)';
                        return (
                            <div
                                key={i}
                                className={`tw:grid tw:aspect-square tw:place-items-center tw:bg-(--cell-bg) tw:animate-[loaderCell_1.9s_ease-in-out_infinite] ${right} ${bottom}`}
                                style={{ animationDelay: delay }}
                            >
                                {isGiven(i) && (
                                    <span
                                        className="tw:text-[15px] tw:font-bold tw:text-(--given-color) tw:animate-[loaderDigit_1.9s_ease-in-out_infinite] tw:sm:text-base"
                                        style={{ animationDelay: delay }}
                                    >
                                        {digit}
                                    </span>
                                )}
                            </div>
                        );
                    })}
                </div>
                {/* light sweep across the board */}
                <div className="tw:pointer-events-none tw:absolute tw:inset-y-0 tw:w-1/2 tw:bg-[linear-gradient(100deg,transparent,rgba(255,255,255,0.09),transparent)] tw:animate-[loaderSweep_1.9s_ease-in-out_infinite]" />
            </div>
            <p className="tw:flex tw:items-baseline tw:gap-1 tw:text-sm tw:font-medium tw:tracking-[.3px] tw:text-(--val-color)" aria-hidden="true">
                {label}
                {[0, 1, 2].map((d) => (
                    <span key={d} className="tw:animate-[loaderDot_1.2s_ease-in-out_infinite]" style={{ animationDelay: `${d * 160}ms` }}>.</span>
                ))}
            </p>
        </div>
    );
}
