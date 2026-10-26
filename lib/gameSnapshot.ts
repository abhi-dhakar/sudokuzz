/**
 * Language switching navigates between locale root layouts, which Next.js
 * serves as a fresh document. To avoid throwing away a puzzle the player has
 * not touched yet, the game snapshot is handed over through sessionStorage.
 *
 * Only an explicit "start a new language" click writes a snapshot, and the
 * snapshot is consumed (and removed) on the very next load, so normal
 * reloads keep their existing behaviour.
 */

export const GAME_SNAPSHOT_EVENT = 'sudokuzz:snapshot-game';
const STORAGE_KEY = 'sudokuzz:restore-game';

export function writeGameSnapshot(state: unknown): void {
    try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
        /* Private mode or storage disabled: switching still works. */
    }
}

export function readGameSnapshot<T>(): T | null {
    try {
        const raw = sessionStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        sessionStorage.removeItem(STORAGE_KEY);
        return JSON.parse(raw) as T;
    } catch {
        return null;
    }
}

export function clearGameSnapshot(): void {
    try {
        sessionStorage.removeItem(STORAGE_KEY);
    } catch {
        /* ignore */
    }
}

/** Ask the mounted game to save its current state (no-op when unmounted). */
export function requestGameSnapshot(): void {
    if (typeof window === 'undefined') return;
    window.dispatchEvent(new Event(GAME_SNAPSHOT_EVENT));
}
