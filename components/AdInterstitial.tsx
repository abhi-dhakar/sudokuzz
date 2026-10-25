'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FOCUS_RING } from './uiClasses';

export type AdReason = 'hints' | 'mistakes';
const AD_DURATION_SECONDS = 5;
const SUCCESS_DISPLAY_MS = 1200;

export default function AdInterstitial({ reason, onClose, onReward }: {
    reason: AdReason;
    onClose: () => void;
    onReward?: () => void;
}) {
    const closeRef = useRef<HTMLButtonElement>(null);
    const onCloseRef = useRef(onClose);
    const onRewardRef = useRef(onReward);
    const [countdown, setCountdown] = useState(AD_DURATION_SECONDS);
    const [rewarded, setRewarded] = useState(false);

    useEffect(() => {
        onCloseRef.current = onClose;
        onRewardRef.current = onReward;
    }, [onClose, onReward]);

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus();
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onCloseRef.current();
                return;
            }
            if (event.key !== 'Tab') return;
            const focusable = document.querySelectorAll<HTMLElement>('[role="dialog"] button:not([disabled]), [role="dialog"] a[href]');
            if (!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
            else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        };
        document.addEventListener('keydown', onKeyDown);
        const startedAt = Date.now();
        const interval = window.setInterval(() => {
            const elapsed = (Date.now() - startedAt) / 1000;
            const left = Math.max(0, AD_DURATION_SECONDS - elapsed);
            setCountdown(left);
            if (left === 0) {
                window.clearInterval(interval);
                setRewarded(true);
                onRewardRef.current?.();
            }
        }, 50);
        const closeTimeout = window.setTimeout(() => onCloseRef.current(), (AD_DURATION_SECONDS * 1000) + SUCCESS_DISPLAY_MS);
        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', onKeyDown);
            window.clearInterval(interval);
            window.clearTimeout(closeTimeout);
            if (previousFocus?.isConnected) previousFocus.focus();
        };
    }, []);

    useEffect(() => {
        if (rewarded) closeRef.current?.focus();
    }, [rewarded]);

    if (typeof document === 'undefined') return null;
    const isMistakeOffer = reason === 'mistakes';

    return createPortal(
        <div className="tw:fixed tw:inset-0 tw:z-[400] tw:grid tw:place-items-center tw:bg-[rgba(3,6,16,0.78)] tw:p-5 tw:backdrop-blur-[10px] tw:animate-[fadeIn_.16s_ease-out]" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
            <section className="tw:relative tw:w-full tw:max-w-[440px] tw:overflow-hidden tw:rounded-[24px] tw:border tw:border-(--panel-border) tw:bg-(--bg) tw:text-(--text) tw:shadow-[0_32px_100px_rgba(0,0,0,0.62)] tw:animate-[popIn_.2s_ease-out]" role="dialog" aria-modal="true" aria-labelledby="swipepost-ad-title" aria-describedby="swipepost-ad-description">
                <div className="tw:absolute tw:inset-x-0 tw:top-0 tw:z-10 tw:h-1.5 tw:bg-(--stroke)" role="progressbar" aria-label="Reward countdown" aria-valuemin={0} aria-valuemax={AD_DURATION_SECONDS} aria-valuenow={AD_DURATION_SECONDS - countdown}>
                    <div className="tw:h-full tw:bg-(--accent) tw:transition-[width] tw:duration-75" style={{ width: `${((AD_DURATION_SECONDS - countdown) / AD_DURATION_SECONDS) * 100}%` }} />
                </div>
                <div className="tw:pointer-events-none tw:absolute tw:-right-20 tw:-top-24 tw:size-64 tw:rounded-full tw:bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_24%,transparent),transparent_68%)]" aria-hidden="true" />
                <header className="tw:relative tw:flex tw:items-center tw:justify-between tw:border-b tw:border-(--stroke) tw:px-6 tw:pb-4 tw:pt-6">
                    <div className="tw:flex tw:items-center tw:gap-2.5">
                        <span className="tw:grid tw:size-9 tw:place-items-center tw:rounded-xl tw:bg-(--accent) tw:text-[12px] tw:font-black tw:tracking-[-1px] tw:text-white" aria-hidden="true">SP</span>
                        <div>
                            <span className="tw:block tw:text-[13px] tw:font-bold tw:leading-tight">SwipePost</span>
                            <span className="tw:mt-0.5 tw:block tw:text-[9px] tw:font-bold tw:uppercase tw:tracking-[1.5px] tw:text-(--muted)">Sponsored</span>
                        </div>
                    </div>
                    <div className="tw:flex tw:items-center tw:gap-2">
                        <span className="tw:rounded-full tw:border tw:border-(--stroke) tw:bg-(--glass) tw:px-2.5 tw:py-1.5 tw:text-[10px] tw:font-semibold tw:text-(--muted)" aria-live="polite">
                            {rewarded ? 'Reward ready' : `Reward in ${Math.ceil(countdown)}s`}
                        </span>
                        <button ref={closeRef} className={`${FOCUS_RING} tw:grid tw:size-8 tw:cursor-pointer tw:place-items-center tw:rounded-full tw:border tw:border-(--stroke) tw:bg-(--glass) tw:text-lg tw:text-(--muted) tw:transition-colors tw:hover:text-(--text)`} aria-label="Close ad" onClick={onClose}>×</button>
                    </div>
                </header>

                <div className="tw:relative tw:p-6 tw:pt-5">
                    <div className="tw:mb-4 tw:grid tw:size-12 tw:place-items-center tw:rounded-[15px] tw:border tw:border-[color-mix(in_srgb,var(--accent)_30%,transparent)] tw:bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] tw:text-(--accent)" aria-hidden="true">
                        <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5z"/><path d="m5 17 4.5-4.5 3 3L15 13l4 4"/><circle cx="15.5" cy="8.5" r="1.5"/></svg>
                    </div>
                    <h2 id="swipepost-ad-title" className="tw:mb-2 tw:text-[25px] tw:font-extrabold tw:leading-[1.15] tw:tracking-[-.6px]">
                        {isMistakeOffer ? 'Keep your puzzle going' : 'Need a little help?'}
                    </h2>
                    <p id="swipepost-ad-description" className="tw:mb-5 tw:max-w-[350px] tw:text-[13px] tw:leading-[1.65] tw:text-(--muted)">
                        {isMistakeOffer
                            ? 'Check out SwipePost. Three extra mistake chances will be added automatically in a moment.'
                            : 'Check out SwipePost. A hint will be revealed on your puzzle in a moment.'}
                    </p>

                    <div className="tw:mb-5 tw:flex tw:items-center tw:gap-3 tw:rounded-[14px] tw:border tw:border-(--stroke) tw:bg-(--glass) tw:px-4 tw:py-3">
                        <span className="tw:grid tw:size-8 tw:shrink-0 tw:place-items-center tw:rounded-full tw:bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] tw:text-(--accent)" aria-hidden="true">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4 4L19 6"/></svg>
                        </span>
                        <div className="tw:min-w-0">
                            <span className="tw:block tw:text-[9px] tw:font-bold tw:uppercase tw:tracking-[1.2px] tw:text-(--muted)">Your reward</span>
                            <span className="tw:mt-0.5 tw:block tw:text-[12px] tw:font-bold">{isMistakeOffer ? '+3 mistake chances' : '1 hint revealed'}</span>
                        </div>
                    </div>

                    {rewarded ? (
                        <div className="tw:flex tw:min-h-12 tw:items-center tw:justify-center tw:gap-2 tw:rounded-xl tw:bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] tw:px-4 tw:py-3 tw:text-center tw:text-[12px] tw:font-bold tw:text-(--text)" role="status">
                            <span aria-hidden="true">✓</span>{isMistakeOffer ? '3 extra chances added successfully!' : 'Hint shown successfully!'}
                        </div>
                    ) : (
                        <a className={`${FOCUS_RING} tw:flex tw:min-h-[50px] tw:items-center tw:justify-center tw:gap-2 tw:rounded-xl tw:bg-(--accent) tw:px-4 tw:py-3 tw:text-center tw:text-[13px] tw:font-bold tw:text-white tw:no-underline tw:shadow-[0_8px_22px_color-mix(in_srgb,var(--accent)_28%,transparent)] tw:transition-[filter,transform] tw:hover:-translate-y-px tw:hover:brightness-110`} href="https://swipepost-platform.vercel.app/" target="_blank" rel="noopener noreferrer">
                            Visit Website
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>
                        </a>
                    )}
                </div>
            </section>
        </div>,
        document.body
    );
}
