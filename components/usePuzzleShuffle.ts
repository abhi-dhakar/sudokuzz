'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const DURATION = 900;
const FRAME_INTERVAL = 45;

type RevealState = { seed: string; elapsed: number; active: boolean };
export type ShuffleGlyph = { character: string; opacity: number } | undefined;

/** A visual-only reveal: never writes to Sudoku values, clues, history or notes. */
export function usePuzzleShuffle(seed: string, symbols: string, size: number) {
    const [reveal, setReveal] = useState<RevealState>({ seed: '', elapsed: 0, active: false });
    const frameRef = useRef(0);
    // A new puzzle starts covered immediately, before its first effect runs.
    const active = reveal.seed !== seed || reveal.active;
    const elapsed = reveal.seed === seed ? reveal.elapsed : 0;

    useEffect(() => {
        const media = window.matchMedia('(prefers-reduced-motion: reduce)');
        const start = performance.now();
        let lastFrame = -1;
        let cancelled = false;

        const finish = () => {
            cancelled = true;
            cancelAnimationFrame(frameRef.current);
            setReveal({ seed, elapsed: DURATION, active: false });
        };
        const tick = (now: number) => {
            if (cancelled) return;
            if (media.matches) { finish(); return; }
            const elapsed = Math.min(now - start, DURATION);
            const frame = Math.floor(elapsed / FRAME_INTERVAL);
            if (elapsed === DURATION || frame !== lastFrame) {
                setReveal({ seed, elapsed, active: elapsed < DURATION });
                lastFrame = frame;
            }
            if (elapsed < DURATION) frameRef.current = requestAnimationFrame(tick);
        };
        const onMotionChange = () => { if (media.matches) finish(); };
        media.addEventListener('change', onMotionChange);
        frameRef.current = requestAnimationFrame(tick);
        return () => {
            cancelled = true;
            cancelAnimationFrame(frameRef.current);
            media.removeEventListener('change', onMotionChange);
        };
    }, [seed]);

    // Let players interact immediately instead of waiting for a cosmetic effect.
    const skip = useCallback(() => {
        cancelAnimationFrame(frameRef.current);
        setReveal({ seed, elapsed: DURATION, active: false });
    }, [seed]);

    const glyph = (index: number, grid = 0): ShuffleGlyph => {
        if (!active) return undefined;
        const row = Math.floor(index / size), col = index % size;
        const wave = (row + col) / Math.max(1, 2 * (size - 1));
        const scatter = ((index * 37 + grid * 19) % 97) / 96;
        const settleAt = 340 + (wave * 0.6 + scatter * 0.4) * 560;
        if (elapsed >= settleAt) return undefined;
        const frame = Math.floor(elapsed / FRAME_INTERVAL);
        const character = symbols[(index * 7 + grid * 11 + frame) % symbols.length];
        return { character, opacity: Math.min(1, (settleAt - elapsed) / 110) };
    };

    return { active, glyph, skip };
}
