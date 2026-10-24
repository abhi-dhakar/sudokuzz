'use client';

import type { ShuffleGlyph } from './usePuzzleShuffle';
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
    const hasNotes = !v && notes.some(Boolean);
    return (
        <div
            className={cellClasses({ style, right, bottom, given, wrong, sel, peer, same, diag, windoku, cage, samurai })}
            role="gridcell"
            aria-label={`Row and column cell ${i + 1}${valChar ? `, ${valChar}` : ', empty'}`}
            aria-selected={sel}
            onClick={onClick}
            title={given ? 'Given' : 'Cell'}
        >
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
                    style={{ opacity: shuffleGlyph.opacity }}
                >
                    {shuffleGlyph.character}
                </span>
            )}
            <span className={valClasses({ given, wrong, style, samurai })}>{valChar}</span>
        </div>
    );
}
