'use client';

import type { ShuffleGlyph } from './usePuzzleShuffle';

interface CellProps {
    i: number;
    cls: string;
    given: boolean;
    wrong: boolean;
    sel: boolean;
    peer: boolean;
    same: boolean;
    v: number;
    valChar: string;
    notes: string[]; // length N, entry per number: char or ''
    killerSum?: number;
    shuffleGlyph?: ShuffleGlyph;
    onClick: () => void;
}

export default function Cell({
    i,
    cls,
    given,
    wrong,
    sel,
    peer,
    same,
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
            className={[cls, given && 'given', wrong && 'wrong', peer && 'peer', same && 'same', sel && 'sel'].filter(Boolean).join(' ')}
            role="gridcell"
            aria-label={`Row and column cell ${i + 1}${valChar ? `, ${valChar}` : ', empty'}`}
            aria-selected={sel}
            onClick={onClick}
            title={given ? 'Given' : 'Cell'}
        >
            {killerSum !== undefined ? (
                <div className="killer-sum">{killerSum}</div>
            ) : null}
            <div
                className="notes"
                style={{ display: hasNotes ? 'grid' : 'none' }}
            >
                {notes.map((ch, k) => (
                    <span key={k + 1}>{ch}</span>
                ))}
            </div>
            {shuffleGlyph && <span className="puzzle-shuffle-glyph" aria-hidden="true" style={{ opacity: shuffleGlyph.opacity }}>{shuffleGlyph.character}</span>}
            <span className="val">{valChar}</span>
        </div>
    );
}
