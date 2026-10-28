'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const DURATION = 1010;

export type ShuffleGlyph = {
    character: string;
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
 * a single requestAnimationFrame loop updates only the changing text nodes,
 * while CSS handles each cell's timed fade without React work per frame.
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
        let cancelled = false;
        // Cache the board's glyph nodes once. Querying the full DOM on every
        // animation frame made low-end phones spend a noticeable part of the
        // frame budget just finding the same cells again.
        const updateInterval = size >= 16 ? 140 : size >= 12 ? 100 : 45;
        const collectGlyphs = () => Array.from(document.querySelectorAll<HTMLElement>('.puzzle-shuffle-glyph')).map((el) => ({
            el,
            settleAt: Number(el.dataset.settleAt ?? DURATION),
            index: Number(el.dataset.index ?? 0),
            grid: Number(el.dataset.grid ?? 0),
            frame: 0,
            nextUpdateAt: (((Number(el.dataset.index ?? 0) * 37 + Number(el.dataset.grid ?? 0) * 19) % 97) / 97) * updateInterval,
            settled: false,
        }));
        let glyphs = collectGlyphs();
        let start = glyphs.length ? performance.now() : null;
        const tick = (now: number) => {
            if (cancelled) return;
            // Initial puzzle generation can temporarily render a loading
            // board. Wait for the real glyph nodes before starting the timer.
            if (!glyphs.length) {
                glyphs = collectGlyphs();
                if (!glyphs.length) {
                    frameRef.current = requestAnimationFrame(tick);
                    return;
                }
                start = now;
            }
            const elapsed = Math.min(now - (start ?? now), DURATION);
            glyphs.forEach((glyph) => {
                if (glyph.settled) return;
                if (elapsed >= glyph.settleAt) {
                    glyph.settled = true;
                    return;
                }
                if (elapsed >= glyph.nextUpdateAt) {
                    glyph.frame++;
                    glyph.el.textContent = symbols[(glyph.index * 7 + glyph.grid * 11 + glyph.frame) % symbols.length];
                    glyph.nextUpdateAt = elapsed + updateInterval;
                }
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
            settleAt: settleTime(index, grid, size),
            index,
            grid
        };
    };

    return { active, glyph, skip };
}
