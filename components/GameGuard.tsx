'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import { useI18n } from './I18nProvider';

const HISTORY_INDEX = '__sudokuzzHistoryIndex';
type Action = () => void;
type GuardContext = {
    setGameStarted: (started: boolean) => void;
    confirmDiscard: (action: Action) => void;
    confirmationOpen: boolean;
};
const Context = createContext<GuardContext | null>(null);

function readIndex(state: unknown): number | undefined {
    if (!state || typeof state !== 'object') return undefined;
    const value = (state as Record<string, unknown>)[HISTORY_INDEX];
    return typeof value === 'number' ? value : undefined;
}
function indexedState(state: unknown, index: number) {
    return { ...(state && typeof state === 'object' ? state : {}), [HISTORY_INDEX]: index };
}

/** Shared across routes so links and browser history use the same discard guard. */
export function GameGuardProvider({ children }: { children: ReactNode }) {
    const router = useRouter();
    const { t } = useI18n();
    const leaveStrings = t.guard;
    const startedRef = useRef(false);
    const pendingRef = useRef<Action | null>(null);
    const historyIndexRef = useRef(0);
    const [confirmationOpen, setConfirmationOpen] = useState(false);
    const keepPlayingRef = useRef<HTMLButtonElement>(null);
    const modalRef = useRef<HTMLDivElement>(null);

    const setGameStarted = useCallback((started: boolean) => {
        startedRef.current = started;
    }, []);

    const confirmDiscard = useCallback((action: Action) => {
        if (!startedRef.current) { action(); return; }
        if (pendingRef.current) return;
        pendingRef.current = action;
        setConfirmationOpen(true);
    }, []);

    const cancel = useCallback(() => {
        pendingRef.current = null;
        setConfirmationOpen(false);
    }, []);
    const leave = useCallback(() => {
        const action = pendingRef.current;
        pendingRef.current = null;
        startedRef.current = false;
        setConfirmationOpen(false);
        action?.();
    }, []);

    useEffect(() => {
        // Browsers deliberately replace custom text with a standard leave-page warning.
        const beforeUnload = (event: BeforeUnloadEvent) => {
            if (!startedRef.current) return;
            event.preventDefault();
            event.returnValue = '';
        };
        const clickLink = (event: MouseEvent) => {
            if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            const target = event.target;
            const anchor = target instanceof Element ? target.closest('a[href]') : null;
            if (!(anchor instanceof HTMLAnchorElement) || anchor.download || (anchor.target && anchor.target !== '_self')) return;
            const url = new URL(anchor.href, location.href);
            if (!['http:', 'https:'].includes(url.protocol)) return;
            // Clicking the selected category is not a request to abandon the game.
            if (anchor.matches('.nav-cat[aria-current="page"]')) {
                event.preventDefault();
                event.stopImmediatePropagation();
                return;
            }
            if (url.origin === location.origin && url.pathname === location.pathname && url.search === location.search) return;
            if (!startedRef.current) return;
            event.preventDefault();
            event.stopImmediatePropagation();
            confirmDiscard(() => {
                if (url.origin === location.origin) router.push(url.pathname + url.search + url.hash);
                else location.assign(url.href);
            });
        };

        window.addEventListener('beforeunload', beforeUnload);
        document.addEventListener('click', clickLink, true);
        return () => {
            window.removeEventListener('beforeunload', beforeUnload);
            document.removeEventListener('click', clickLink, true);
        };
    }, [router, confirmDiscard]);

    useEffect(() => {
        // Tag actual history entries, without creating duplicate/sentinel entries.
        // On Back/Forward, restore the current entry before asking. Cancel then
        // preserves both the mounted puzzle and the original history position.
        const originalPush = history.pushState;
        const originalReplace = history.replaceState;
        historyIndexRef.current = readIndex(history.state) ?? 0;
        let restoring: { delta: number; index: number } | null = null;
        originalReplace.call(history, indexedState(history.state, historyIndexRef.current), '');

        const push: History['pushState'] = function (data: unknown, unused: string, url?: string | URL | null) {
            const nextIndex = readIndex(data) ?? ((readIndex(history.state) ?? historyIndexRef.current) + 1);
            originalPush.call(history, indexedState(data, nextIndex), unused, url);
            historyIndexRef.current = nextIndex;
        };
        const replace: History['replaceState'] = function (data: unknown, unused: string, url?: string | URL | null) {
            originalReplace.call(history, indexedState(data, readIndex(data) ?? historyIndexRef.current), unused, url);
        };
        history.pushState = push;
        history.replaceState = replace;

        const pop = (event: PopStateEvent) => {
            const targetIndex = readIndex(event.state);
            if (restoring && targetIndex === restoring.index) {
                event.stopImmediatePropagation();
                const { delta } = restoring;
                restoring = null;
                confirmDiscard(() => history.go(delta));
                return;
            }
            if (targetIndex === undefined) return; // Cross-document exits use beforeunload.
            const delta = targetIndex - historyIndexRef.current;
            if (startedRef.current && delta !== 0) {
                event.stopImmediatePropagation();
                restoring = { delta, index: historyIndexRef.current };
                history.go(-delta);
                return;
            }
            historyIndexRef.current = targetIndex;
        };
        window.addEventListener('popstate', pop, true);
        return () => {
            window.removeEventListener('popstate', pop, true);
            if (history.pushState === push) history.pushState = originalPush;
            if (history.replaceState === replace) history.replaceState = originalReplace;
        };
    }, [confirmDiscard]);

    useEffect(() => {
        if (!confirmationOpen) return;
        const previousFocus = document.activeElement as HTMLElement | null;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        keepPlayingRef.current?.focus();
        const keys = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault(); event.stopImmediatePropagation(); cancel();
            } else if (event.key === 'Tab') {
                const buttons = modalRef.current?.querySelectorAll<HTMLButtonElement>('button');
                if (!buttons?.length) return;
                const first = buttons[0], last = buttons[buttons.length - 1];
                if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
                else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
            }
        };
        document.addEventListener('keydown', keys, true);
        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', keys, true);
            if (previousFocus?.isConnected) previousFocus.focus();
        };
    }, [confirmationOpen, cancel]);

    return <Context.Provider value={{ setGameStarted, confirmDiscard, confirmationOpen }}>
        {children}
        {confirmationOpen && createPortal(
            <div className="leave-overlay tw:fixed tw:inset-0 tw:z-[300] tw:grid tw:place-items-center tw:bg-[rgba(3,6,16,0.72)] tw:p-[22px] tw:backdrop-blur-[9px] tw:animate-[fadeIn_.16s_ease-out]" onClick={event => { if (event.target === event.currentTarget) cancel(); }}>
                <div ref={modalRef} className="leave-dialog tw:w-full tw:max-w-[430px] tw:animate-[popIn_.2s_ease-out] tw:rounded-[22px] tw:border tw:border-(--panel-border) tw:bg-(--bg) tw:p-[30px] tw:text-(--text) tw:shadow-[0_30px_100px_rgba(0,0,0,0.5)] tw:max-[480px]:p-[25px]" role="alertdialog" aria-modal="true" aria-labelledby="leave-title" aria-describedby="leave-description">
                    <div className="leave-icon tw:mb-6 tw:grid tw:size-[52px] tw:place-items-center tw:rounded-2xl tw:border tw:border-[color-mix(in_srgb,var(--accent)_30%,transparent)] tw:bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] tw:text-(--accent)" aria-hidden="true">
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 4h.01"/></svg>
                    </div>
                    <span className="leave-eyebrow tw:mb-2.5 tw:block tw:text-[10px] tw:font-bold tw:tracking-[1.8px] tw:text-(--accent)">{leaveStrings.eyebrow}</span>
                    <h2 id="leave-title" className="tw:mb-3 tw:text-[23px] tw:leading-[1.3] tw:tracking-[-.5px] tw:max-[480px]:text-[21px]">{leaveStrings.title}</h2>
                    <p id="leave-description" className="tw:text-sm tw:leading-[1.8] tw:text-(--text) tw:opacity-65">{leaveStrings.body}</p>
                    <div className="leave-actions tw:mt-[26px] tw:flex tw:gap-2.5">
                        <button ref={keepPlayingRef} className="leave-stay tw:flex-1 tw:cursor-pointer tw:rounded-[11px] tw:border tw:border-(--stroke) tw:bg-(--glass) tw:px-2.5 tw:py-3 tw:text-[13px] tw:font-semibold tw:text-(--text) tw:transition-[filter_.15s] tw:hover:brightness-110 tw:focus-visible:outline-2 tw:focus-visible:outline-(--accent) tw:focus-visible:outline-offset-[3px]" onClick={cancel}>{leaveStrings.keepPlaying}</button>
                        <button className="leave-confirm tw:flex-1 tw:cursor-pointer tw:rounded-[11px] tw:border tw:border-transparent tw:bg-(--accent) tw:px-2.5 tw:py-3 tw:text-[13px] tw:font-semibold tw:text-white tw:transition-[filter_.15s] tw:hover:brightness-115 tw:focus-visible:outline-2 tw:focus-visible:outline-(--accent) tw:focus-visible:outline-offset-[3px]" onClick={leave}>{leaveStrings.leaveGame}</button>
                    </div>
                </div>
            </div>,
            document.querySelector('.game-shell') ?? document.body
        )}
    </Context.Provider>;
}

export function useGameGuard() {
    const guard = useContext(Context);
    if (!guard) throw new Error('useGameGuard must be used within GameGuardProvider');
    return guard;
}
