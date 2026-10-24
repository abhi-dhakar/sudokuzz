'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const DURATION = 900;
const FRAME_INTERVAL = 45;

export type ShuffleGlyph = {
    character: string;
    opacity: number;
    /** ms into the reveal at which this cell settles (used by the DOM animator). */
    settleAt: number;
    index: number;
    grid: number;
} | undefined;

function settleTime(index: number, grid: number, size: number): number {
    const row = Math.floor(index / size), col = index % size;
    const wave = (row + col) / Math.max(1, 2 * (size - 1));
    const scatter = ((index * 37 + grid * 19) % 97) / 96;
    return 340 + (wave * 0.6 + scatter * 0.4) * 560;
}

/**
 * A visual-only reveal: never writes to Sudoku values, clues, history or notes.
 *
 * Performance note: this used to store `elapsed` in React state and tick it
 * every 45 ms, which re-rendered the entire Hero (board, sidebars, keypad —
 * up to 405 cells on Samurai) on every frame. Whenever a frame's render took
 * longer than the frame interval the animation visibly froze/stuttered.
 * Now React only renders the glyphs once (and removes them at the end);
 * a single requestAnimationFrame loop updates their text/opacity directly
 * in the DOM, so no React work happens per frame.
 */
export function usePuzzleShuffle(seed: string, symbols: string, size: number) {
    const [finishedSeed, setFinishedSeed] = useState('');
    const [reducedMotion, setReducedMotion] = useState(
        () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
    const frameRef = useRef(0);
    const active = finishedSeed !== seed && !reducedMotion;

    useEffect(() => {
        const media = window.matchMedia('(prefers-reduced-motion: reduce)');
        const onChange = () => {
            setReducedMotion(media.matches);
            // Don't replay this puzzle's reveal if reduced motion is later turned off.
            if (media.matches) setFinishedSeed(seed);
        };
        media.addEventListener('change', onChange);
        return () => media.removeEventListener('change', onChange);
    }, [seed]);

    useEffect(() => {
        if (!active) return;
        const start = performance.now();
        let cancelled = false;
        const tick = (now: number) => {
            if (cancelled) return;
            const elapsed = Math.min(now - start, DURATION);
            const frame = Math.floor(elapsed / FRAME_INTERVAL);
            document.querySelectorAll<HTMLElement>('.puzzle-shuffle-glyph').forEach((el) => {
                const settleAt = Number(el.dataset.settleAt ?? DURATION);
                if (elapsed >= settleAt) {
                    el.style.opacity = '0';
                    return;
                }
                const index = Number(el.dataset.index ?? 0);
                const grid = Number(el.dataset.grid ?? 0);
                el.textContent = symbols[(index * 7 + grid * 11 + frame) % symbols.length];
                el.style.opacity = String(Math.min(1, (settleAt - elapsed) / 110));
            });
            if (elapsed < DURATION) {
                frameRef.current = requestAnimationFrame(tick);
            } else {
                setFinishedSeed(seed);
            }
        };
        frameRef.current = requestAnimationFrame(tick);
        return () => {
            cancelled = true;
            cancelAnimationFrame(frameRef.current);
        };
    }, [active, seed, symbols]);

    // Let players interact immediately instead of waiting for a cosmetic effect.
    const skip = useCallback(() => {
        cancelAnimationFrame(frameRef.current);
        setFinishedSeed(seed);
    }, [seed]);

    const glyph = (index: number, grid = 0): ShuffleGlyph => {
        if (!active) return undefined;
        return {
            character: symbols[(index * 7 + grid * 11) % symbols.length],
            opacity: 1,
            settleAt: settleTime(index, grid, size),
            index,
            grid
        };
    };

    return { active, glyph, skip };
}
