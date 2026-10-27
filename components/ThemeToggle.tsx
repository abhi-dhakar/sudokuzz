'use client';

import { useTheme } from './ThemeContext';
import { useI18n } from './I18nProvider';
import { FOCUS_RING } from './uiClasses';

export default function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const { t } = useI18n();
    const isLight = theme === 'light';
    const nextTheme = isLight ? 'dark' : 'light';

    return (
        <button
            type="button"
            aria-pressed={isLight}
            aria-label={nextTheme === 'light' ? t.themeToggle.lightTheme : t.themeToggle.darkTheme}
            title={isLight ? t.themeToggle.light : t.themeToggle.dark}
            onClick={() => setTheme(nextTheme)}
            className={`theme-toggle ${FOCUS_RING} tw:flex tw:h-[32px] tw:w-[54px] tw:shrink-0 tw:cursor-pointer tw:items-center tw:rounded-full tw:border tw:border-(--stroke) tw:p-[3px] tw:transition-colors tw:duration-200 ${isLight ? 'tw:justify-end tw:bg-[#dcfce7]' : 'tw:justify-start tw:bg-[#292929]'}`}
        >
            <span className={`tw:grid tw:size-6 tw:place-items-center tw:rounded-full tw:shadow-sm tw:transition-colors tw:duration-200 ${isLight ? 'tw:bg-(--accent) tw:text-white' : 'tw:bg-white tw:text-[#202020]'}`}>
                {isLight ? (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="4" />
                        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                    </svg>
                ) : (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
                    </svg>
                )}
            </span>
        </button>
    );
}
