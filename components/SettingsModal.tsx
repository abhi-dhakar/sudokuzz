'use client';

import { useTheme, THEMES, THEME_PREVIEWS } from './ThemeContext';
import { BOARD_STYLES, type BoardStyle } from './boardStyles';
import { useI18n } from './I18nProvider';
import { FOCUS_RING, GRADIENT_TEXT } from './uiClasses';

interface SettingsModalProps {
    open: boolean;
    onClose: () => void;
    boardStyle: BoardStyle;
    onBoardStyle: (s: BoardStyle) => void;
}

const MINI_BASE = 'board-mini tw:mx-auto tw:mb-2 tw:grid tw:size-[60px] tw:grid-cols-3 tw:border-2 tw:border-(--line-hard) tw:bg-(--cell-bg) tw:[&>div]:border-b tw:[&>div]:border-r tw:[&>div]:border-(--line-soft) tw:[&>div]:bg-(--cell-peer) tw:[&>div:nth-child(3n)]:border-r-0 tw:[&>div:nth-child(n+7)]:border-b-0';

const MINI_VARIANT: Record<BoardStyle, string> = {
    classic: '',
    rounded: 'rounded tw:rounded-[10px] tw:[&>div]:rounded-[2px]',
    minimal: 'minimal tw:rounded-[2px] tw:border tw:[&>div]:border',
    bold: 'bold tw:border-[3px] tw:[&>div]:border-b-2 tw:[&>div]:border-r-2',
    paper: 'paper tw:border-[#a88550] tw:bg-[#f5efe0] tw:[&>div]:border-[rgba(100,70,20,0.2)] tw:[&>div]:bg-transparent'
};

export default function SettingsModal({ open, onClose, boardStyle, onBoardStyle }: SettingsModalProps) {
    const { theme, setTheme } = useTheme();
    const { t } = useI18n();
    const s = t.settings;

    return (
        <div
            className={`modal-overlay${open ? ' show' : ''} tw:fixed tw:inset-0 tw:z-[100] tw:items-center tw:justify-center tw:overflow-y-auto tw:p-5 tw:bg-black/65 tw:backdrop-blur-[8px] ${open ? 'tw:flex tw:animate-[fadeIn_.25s_ease]' : 'tw:hidden'}`}
            onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
            <div className="modal tw:max-h-[90vh] tw:w-full tw:max-w-[560px] tw:animate-[popIn_.3s_ease] tw:overflow-y-auto tw:rounded-[22px] tw:border tw:border-(--panel-border) tw:bg-(--panel-bg) tw:p-6 tw:shadow-[0_30px_80px_rgba(0,0,0,0.6)] tw:backdrop-blur-[20px]" role="dialog" aria-modal="true" aria-label={s.dialogLabel} onClick={(e) => e.stopPropagation()}>
                <div className="modal-head tw:mb-5 tw:flex tw:items-center tw:justify-between">
                    <h2 className={`tw:text-[22px] ${GRADIENT_TEXT}`}>⚙ {s.title}</h2>
                    <button className={`modal-close ${FOCUS_RING} tw:grid tw:size-8 tw:place-items-center tw:rounded-full tw:border tw:border-(--stroke) tw:bg-(--glass) tw:text-(--text) tw:hover:border-transparent tw:hover:bg-(--text) tw:hover:text-(--bg)`} aria-label={s.close} onClick={onClose}>✕</button>
                </div>

                <div className="modal-section tw:mb-[22px]">
                    <span className="lbl tw:mb-2.5 tw:block tw:text-[9.5px] tw:uppercase tw:tracking-[1.3px] tw:text-(--muted)">{s.theme}</span>
                    <div className="theme-grid tw:grid tw:grid-cols-[repeat(auto-fill,minmax(140px,1fr))] tw:gap-2.5 tw:max-[720px]:grid-cols-3">
                        {THEMES.map((item) => (
                            <button
                                key={item}
                                className={`theme-opt ${FOCUS_RING} tw:cursor-pointer tw:rounded-xl tw:border-2 tw:bg-(--glass) tw:p-2.5 tw:text-center tw:transition-[.18s] tw:hover:-translate-y-0.5 tw:hover:border-(--accent) ${theme === item ? ' on tw:border-(--accent) tw:shadow-[0_0_0_2px_color-mix(in_srgb,var(--accent)_30%,transparent)]' : ' tw:border-(--stroke)'}`}
                                onClick={() => {
                                    setTheme(item);
                                    onClose();
                                }}
                            >
                                <div className="theme-preview tw:mb-2 tw:flex tw:h-[46px] tw:overflow-hidden tw:rounded-lg">
                                    {THEME_PREVIEWS[item].split(', ').map((c, k) => <div key={k} className="tw:flex-1" style={{ background: c }} />)}
                                </div>
                                <span className="tw:text-xs tw:font-semibold tw:text-(--text)">{s.themes[item]}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="modal-section">
                    <span className="lbl tw:mb-2.5 tw:block tw:text-[9.5px] tw:uppercase tw:tracking-[1.3px] tw:text-(--muted)">{s.boardStyle}</span>
                    <div className="board-grid tw:grid tw:grid-cols-[repeat(auto-fill,minmax(130px,1fr))] tw:gap-2.5 tw:max-[720px]:grid-cols-3">
                        {BOARD_STYLES.map((bs) => (
                            <button
                                key={bs}
                                className={`board-opt ${FOCUS_RING} tw:cursor-pointer tw:rounded-xl tw:border-2 tw:bg-(--glass) tw:p-3 tw:text-center tw:transition-[.18s] tw:hover:-translate-y-0.5 tw:hover:border-(--accent) ${boardStyle === bs ? ' on tw:border-(--accent) tw:shadow-[0_0_0_2px_color-mix(in_srgb,var(--accent)_30%,transparent)]' : ' tw:border-(--stroke)'}`}
                                onClick={() => {
                                    onBoardStyle(bs);
                                    onClose();
                                }}
                            >
                                <div className={`${MINI_BASE} ${MINI_VARIANT[bs]}`}>
                                    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((_, k) => <div key={k} />)}
                                </div>
                                <span className="tw:text-xs tw:font-semibold tw:text-(--text)">{s.styles[bs]}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
