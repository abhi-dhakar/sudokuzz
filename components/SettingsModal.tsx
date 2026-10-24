'use client';

import { useTheme, THEMES, THEME_LABELS, THEME_PREVIEWS } from './ThemeContext';

export type BoardStyle = 'classic' | 'rounded' | 'minimal' | 'bold' | 'paper';

const BOARD_STYLES: BoardStyle[] = ['classic', 'rounded', 'minimal', 'bold', 'paper'];

interface SettingsModalProps {
    open: boolean;
    onClose: () => void;
    boardStyle: BoardStyle;
    onBoardStyle: (s: BoardStyle) => void;
}

export default function SettingsModal({ open, onClose, boardStyle, onBoardStyle }: SettingsModalProps) {
    const { theme, setTheme } = useTheme();

    return (
        <div className={`modal-overlay${open ? ' show' : ''}`} onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
        }}>
            <div className="modal" role="dialog" aria-modal="true" aria-label="Game settings" onClick={(e) => e.stopPropagation()}>
                <div className="modal-head">
                    <h2>⚙ Settings</h2>
                    <button className="modal-close" aria-label="Close settings" onClick={onClose}>✕</button>
                </div>

                <div className="modal-section">
                    <span className="lbl">Theme</span>
                    <div className="theme-grid">
                        {THEMES.map((t) => (
                            <button key={t} className={`theme-opt${theme === t ? ' on' : ''}`} onClick={() => setTheme(t)}>
                                <div className="theme-preview">
                                    {THEME_PREVIEWS[t].split(', ').map((c, k) => <div key={k} style={{ background: c }} />)}
                                </div>
                                <span>{THEME_LABELS[t]}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="modal-section">
                    <span className="lbl">Board Style</span>
                    <div className="board-grid">
                        {BOARD_STYLES.map((bs) => (
                            <button key={bs} className={`board-opt${boardStyle === bs ? ' on' : ''}`} onClick={() => onBoardStyle(bs)}>
                                <div className={`board-mini${bs === 'rounded' ? ' rounded' : ''}${bs === 'minimal' ? ' minimal' : ''}${bs === 'bold' ? ' bold' : ''}${bs === 'paper' ? ' paper' : ''}`}>
                                    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((_, k) => <div key={k} />)}
                                </div>
                                <span>{bs.charAt(0).toUpperCase() + bs.slice(1)}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
