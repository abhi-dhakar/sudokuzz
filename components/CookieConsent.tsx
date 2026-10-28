'use client';

import { useSyncExternalStore } from 'react';
import {
    getStoredConsent,
    setStoredConsent,
    updateGtagConsent,
    isAnalyticsConfigured,
    type ConsentStatus,
} from '@/lib/analytics';
import type { Locale } from '@/lib/i18n/config';
import { ACCENT_SURFACE, FOCUS_RING } from './uiClasses';

const CONSENT_COPY: Record<Locale, {
    title: string;
    message: string;
    accept: string;
    decline: string;
    close: string;
}> = {
    en: {
        title: 'Cookie & Privacy Preferences',
        message: 'Sudokuzz uses analytics cookies to measure gameplay and site usage to improve the puzzle experience. You can choose to accept or decline analytics cookies.',
        accept: 'Accept Analytics',
        decline: 'Decline',
        close: 'Close',
    },
    de: {
        title: 'Cookie- & Datenschutzeinstellungen',
        message: 'Sudokuzz verwendet Analyse-Cookies, um das Gameplay und die Websitenutzung zu messen und das Spielerlebnis zu verbessern. Sie können Analyse-Cookies akzeptieren oder ablehnen.',
        accept: 'Analytik akzeptieren',
        decline: 'Ablehnen',
        close: 'Schließen',
    },
    fr: {
        title: 'Préférences de cookies et confidentialité',
        message: 'Sudokuzz utilise des cookies analytiques pour mesurer la pratique du jeu et la fréquentation afin d’améliorer l’expérience utilisateur. Vous pouvez accepter ou refuser ces cookies.',
        accept: 'Accepter les analyses',
        decline: 'Refuser',
        close: 'Fermer',
    },
    es: {
        title: 'Preferencias de cookies y privacidad',
        message: 'Sudokuzz utiliza cookies analíticas para medir las partidas y el uso del sitio web para mejorar la experiencia de juego. Puede aceptar o rechazar las cookies de análisis.',
        accept: 'Aceptar análisis',
        decline: 'Rechazar',
        close: 'Cerrar',
    },
    ja: {
        title: 'Cookieとプライバシー設定',
        message: 'Sudokuzzはパズルのプレイ状況とサイト利用状況を測定し、ゲーム体験を向上させるために分析用Cookieを使用します。分析用Cookieの許可または拒否を選択できます。',
        accept: '分析を許可',
        decline: '拒否する',
        close: '閉じる',
    },
};

let listeners: Array<() => void> = [];
let forceOpen = false;
let userDismissed = false;

function notify() {
    listeners.forEach((l) => l());
}

function subscribe(callback: () => void) {
    listeners.push(callback);
    const handleOpen = () => {
        forceOpen = true;
        userDismissed = false;
        notify();
    };
    window.addEventListener('sudokuzz:open-cookie-settings', handleOpen);
    return () => {
        listeners = listeners.filter((l) => l !== callback);
        window.removeEventListener('sudokuzz:open-cookie-settings', handleOpen);
    };
}

function getSnapshot(): boolean {
    if (forceOpen) return true;
    if (userDismissed) return false;
    return getStoredConsent() === null;
}

function getServerSnapshot(): boolean {
    return false;
}

export default function CookieConsent({ locale }: { locale: Locale }) {
    const isVisible = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    if (!isAnalyticsConfigured() || !isVisible) {
        return null;
    }

    const copy = CONSENT_COPY[locale] || CONSENT_COPY.en;

    const handleChoice = (status: ConsentStatus) => {
        setStoredConsent(status);
        window.dispatchEvent(new Event('sudokuzz:analytics-consent-change'));
        updateGtagConsent(status);
        forceOpen = false;
        userDismissed = true;
        notify();
    };

    const handleClose = () => {
        forceOpen = false;
        userDismissed = true;
        notify();
    };

    return (
        <aside
            role="dialog"
            aria-modal="false"
            aria-label={copy.title}
            className="cookie-consent tw:fixed tw:bottom-4 tw:inset-x-4 tw:z-50 tw:mx-auto tw:max-w-[560px] tw:rounded-2xl tw:border tw:border-(--panel-border) tw:bg-(--panel-bg) tw:p-4 tw:shadow-[0_20px_50px_rgba(0,0,0,0.55)] tw:backdrop-blur-[16px] tw:animate-[popIn_.25s_ease] tw:sm:p-5"
        >
            <div className="tw:flex tw:items-start tw:justify-between tw:gap-3">
                <div className="tw:flex-1">
                    <h2 className="tw:text-sm tw:font-bold tw:tracking-[.3px] tw:text-(--text)">
                        🍪 {copy.title}
                    </h2>
                    <p className="tw:mt-1.5 tw:text-xs tw:leading-relaxed tw:text-(--muted)">
                        {copy.message}
                    </p>
                </div>
                <button
                    type="button"
                    aria-label={copy.close}
                    onClick={handleClose}
                    className={`${FOCUS_RING} tw:grid tw:size-7 tw:shrink-0 tw:place-items-center tw:rounded-full tw:border tw:border-(--stroke) tw:bg-(--glass) tw:text-xs tw:text-(--muted) tw:transition-[.15s] tw:hover:text-(--text)`}
                >
                    ✕
                </button>
            </div>
            <div className="tw:mt-3.5 tw:flex tw:flex-wrap tw:items-center tw:justify-end tw:gap-2.5">
                <button
                    type="button"
                    onClick={() => handleChoice('denied')}
                    className={`${FOCUS_RING} tw:cursor-pointer tw:rounded-xl tw:border tw:border-(--stroke) tw:bg-white/[.05] tw:px-3.5 tw:py-2 tw:text-xs tw:font-semibold tw:text-(--text) tw:transition-[.15s] tw:hover:border-(--accent) tw:hover:bg-white/[.1]`}
                >
                    {copy.decline}
                </button>
                <button
                    type="button"
                    onClick={() => handleChoice('granted')}
                    className={`${FOCUS_RING} ${ACCENT_SURFACE} tw:cursor-pointer tw:rounded-xl tw:border-0 tw:px-4 tw:py-2 tw:text-xs tw:font-bold tw:text-white tw:shadow-[0_6px_16px_color-mix(in_srgb,var(--accent)_35%,transparent)] tw:transition-[.15s] tw:hover:brightness-110`}
                >
                    {copy.accept}
                </button>
            </div>
        </aside>
    );
}
