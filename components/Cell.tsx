'use client';

import type { ShuffleGlyph } from './usePuzzleShuffle';
import { useI18n } from './I18nProvider';
import { format } from '@/lib/i18n/format';
import {
    cellClasses,
    valClasses,
    notesContainerClasses,
    notesSpanClasses,
    killerSumClasses,
    shuffleGlyphClasses,
    type BoardStyle
} from './boardStyles';

type Border = 'none' | 'soft' | 'hard';

interface CellProps {
    i: number;
    style: BoardStyle;
    right: Border;
    bottom: Border;
    given: boolean;
    wrong: boolean;
    sel: boolean;
    peer: boolean;
    same: boolean;
    diag: boolean;
    windoku: boolean;
    cage?: { top: boolean; bottom: boolean; left: boolean; right: boolean };
    samurai?: boolean;
    v: number;
    valChar: string;
    notes: string[]; // length N, entry per number: char or ''
    killerSum?: number;
    shuffleGlyph?: ShuffleGlyph;
    onClick: () => void;
}

export default function Cell({
    i,
    style,
    right,
    bottom,
    given,
    wrong,
    sel,
    peer,
    same,
    diag,
    windoku,
    cage,
    samurai = false,
    v,
    valChar,
    notes,
    killerSum,
    shuffleGlyph,
    onClick
}: CellProps) {
    const { t } = useI18n();
    const hasNotes = !v && notes.some(Boolean);
    return (
        <div
            className={cellClasses({ style, right, bottom, given, wrong, sel, peer, same, diag, windoku, cage, samurai })}
            role="gridcell"
            aria-label={`${format(t.game.cellLabel, { index: i + 1 })}${valChar ? format(t.game.cellValue, { value: valChar }) : t.game.cellEmpty}`}
            aria-selected={sel}
            onClick={onClick}
            title={given ? 'Given' : 'Cell'}
        >
            {cage ? (
                <div
                    className="killer-cage tw:pointer-events-none tw:absolute tw:z-[2]"
                    style={{
                        top: cage.top ? '2.5px' : '0px',
                        bottom: cage.bottom ? '2.5px' : '0px',
                        left: cage.left ? '2.5px' : '0px',
                        right: cage.right ? '2.5px' : '0px',
                        borderTop: cage.top ? '1px dashed var(--killer)' : 'none',
                        borderBottom: cage.bottom ? '1px dashed var(--killer)' : 'none',
                        borderLeft: cage.left ? '1px dashed var(--killer)' : 'none',
                        borderRight: cage.right ? '1px dashed var(--killer)' : 'none',
                    }}
                    aria-hidden="true"
                />
            ) : null}
            {killerSum !== undefined ? (
                <div className={killerSumClasses(samurai)}>{killerSum}</div>
            ) : null}
            <div
                className={notesContainerClasses()}
                style={{ display: hasNotes ? 'grid' : 'none' }}
            >
                {notes.map((ch, k) => (
                    <span key={k + 1} className={notesSpanClasses(samurai)}>{ch}</span>
                ))}
            </div>
            {shuffleGlyph && (
                <span
                    className={shuffleGlyphClasses({ peer, sel, given, style, samurai })}
                    aria-hidden="true"
                    data-index={shuffleGlyph.index}
                    data-grid={shuffleGlyph.grid}
                    data-settle-at={shuffleGlyph.settleAt}
                    style={{ '--shuffle-settle-delay': `${shuffleGlyph.settleAt}ms` } as React.CSSProperties}
                >
                    {shuffleGlyph.character}
                </span>
            )}
            <span className={valClasses({ given, wrong, style, samurai })}>{valChar}</span>
        </div>
    );
}
