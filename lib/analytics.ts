/**
 * Google Analytics 4 (GA4) integration for Sudokuzz.
 *
 * Provides typed helpers for core gameplay events and SPA page views,
 * integrated with Google Consent Mode v2.
 */

export const GA_MEASUREMENT_ID = (process.env.NEXT_PUBLIC_GA_ID ?? '').trim();

/**
 * Validates whether Google Analytics is configured with a plausible Measurement ID.
 * Returns false if NEXT_PUBLIC_GA_ID is unset, empty, or not matching GA4 pattern.
 */
export function isAnalyticsConfigured(): boolean {
    return Boolean(GA_MEASUREMENT_ID && /^G-[A-Za-z0-9]+$/.test(GA_MEASUREMENT_ID));
}

export type ConsentStatus = 'granted' | 'denied';
export const CONSENT_STORAGE_KEY = 'sudokuzz:analytics-consent';

export function getStoredConsent(): ConsentStatus | null {
    if (typeof window === 'undefined') return null;
    try {
        const val = localStorage.getItem(CONSENT_STORAGE_KEY);
        if (val === 'granted' || val === 'denied') return val;
    } catch {}
    return null;
}

export function setStoredConsent(status: ConsentStatus): void {
    if (typeof window === 'undefined') return;
    try {
        localStorage.setItem(CONSENT_STORAGE_KEY, status);
    } catch {}
}

export function updateGtagConsent(status: ConsentStatus): void {
    if (typeof window === 'undefined') return;
    if (typeof window.gtag === 'function') {
        window.gtag('consent', 'update', {
            analytics_storage: status,
        });
    } else {
        window.dataLayer ||= [];
        window.dataLayer.push([
            'consent',
            'update',
            { analytics_storage: status },
        ]);
    }
}

export function isDebugMode(): boolean {
    if (typeof window === 'undefined') {
        return process.env.NODE_ENV === 'development';
    }
    try {
        if (process.env.NODE_ENV === 'development') return true;
        const search = window.location.search;
        if (search.includes('debug_mode=true') || search.includes('ga_debug=true')) return true;
        if (localStorage.getItem('ga_debug') === 'true') return true;
    } catch {}
    return false;
}

export interface BaseGameParams {
    difficulty?: string;
    variant?: string;
    language?: string;
}

export interface GameCompleteParams extends BaseGameParams {
    duration_seconds: number;
}

export interface DifficultySelectedParams extends BaseGameParams {
    difficulty: string;
}

export interface PageViewParams {
    page_path: string;
    page_title?: string;
    page_location?: string;
    language?: string;
}

export type AnalyticsEventName =
    | 'page_view'
    | 'game_start'
    | 'game_complete'
    | 'difficulty_selected'
    | 'hint_used'
    | 'new_game';

declare global {
    interface Window {
        dataLayer?: unknown[];
        gtag?: (...args: unknown[]) => void;
    }
}

export function trackEvent(name: AnalyticsEventName | string, params?: Record<string, unknown>): void {
    if (typeof window === 'undefined') return;
    if (!isAnalyticsConfigured()) return;

    const eventParams: Record<string, unknown> = { ...(params || {}) };
    if (isDebugMode()) {
        eventParams.debug_mode = true;
    }

    if (getStoredConsent() === 'granted') {
        if (typeof window.gtag === 'function') {
            window.gtag('event', name, eventParams);
        } else if (Array.isArray(window.dataLayer)) {
            window.dataLayer.push(['event', name, eventParams]);
        }
    }

    // Window event for observability, custom tooling, and automated testing
    try {
        window.dispatchEvent(
            new CustomEvent('sudokuzz:analytics', {
                detail: { name, params: eventParams },
            })
        );
    } catch {}
}

export function trackPageView(params: PageViewParams): void {
    trackEvent('page_view', {
        page_path: params.page_path,
        page_title: params.page_title,
        page_location: params.page_location,
        language: params.language,
    });
}

export function trackGameStart(params: BaseGameParams): void {
    trackEvent('game_start', {
        difficulty: params.difficulty,
        variant: params.variant,
        language: params.language,
    });
}

export function trackGameComplete(params: GameCompleteParams): void {
    trackEvent('game_complete', {
        difficulty: params.difficulty,
        variant: params.variant,
        language: params.language,
        duration_seconds: Math.max(0, Math.round(params.duration_seconds)),
    });
}

export function trackDifficultySelected(params: DifficultySelectedParams): void {
    trackEvent('difficulty_selected', {
        difficulty: params.difficulty,
        variant: params.variant,
        language: params.language,
    });
}

export function trackHintUsed(params: BaseGameParams): void {
    trackEvent('hint_used', {
        difficulty: params.difficulty,
        variant: params.variant,
        language: params.language,
    });
}

export function trackNewGame(params: BaseGameParams): void {
    trackEvent('new_game', {
        difficulty: params.difficulty,
        variant: params.variant,
        language: params.language,
    });
}
