'use client';

import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
    GA_MEASUREMENT_ID,
    getStoredConsent,
    isAnalyticsConfigured,
    trackPageView,
    isDebugMode,
} from '@/lib/analytics';
import type { Locale } from '@/lib/i18n/config';
import CookieConsent from './CookieConsent';

export function PageViewTracker({ locale, consentGranted }: { locale: Locale; consentGranted: boolean }) {
    const pathname = usePathname();
    const lastTrackedPath = useRef<string | null>(null);

    useEffect(() => {
        if (!pathname || !isAnalyticsConfigured() || !consentGranted) return;

        const fullPath = window.location.pathname + window.location.search;
        if (lastTrackedPath.current === fullPath) return;
        lastTrackedPath.current = fullPath;

        const frame = requestAnimationFrame(() => {
            trackPageView({
                page_path: fullPath,
                page_location: window.location.href,
                page_title: typeof document !== 'undefined' ? document.title : undefined,
                language: locale,
            });
        });

        return () => cancelAnimationFrame(frame);
    }, [pathname, locale, consentGranted]);

    return null;
}

export default function GoogleAnalytics({ locale }: { locale: Locale }) {
    const [consentGranted, setConsentGranted] = useState(false);

    useEffect(() => {
        const syncConsent = () => setConsentGranted(getStoredConsent() === 'granted');
        syncConsent();
        window.addEventListener('sudokuzz:analytics-consent-change', syncConsent);
        return () => window.removeEventListener('sudokuzz:analytics-consent-change', syncConsent);
    }, []);

    if (!isAnalyticsConfigured()) {
        return null;
    }

    const gaId = GA_MEASUREMENT_ID;
    const debug = isDebugMode();

    const consentScript = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  'analytics_storage': 'denied',
  'ad_storage': 'denied',
  'ad_user_data': 'denied',
  'ad_personalization': 'denied',
  'wait_for_update': 500
});
try {
  if (localStorage.getItem('sudokuzz:analytics-consent') === 'granted') {
    gtag('consent', 'update', {
      'analytics_storage': 'granted'
    });
  }
} catch (e) {}
gtag('js', new Date());
gtag('config', '${gaId}', {
  send_page_view: false${debug ? ', debug_mode: true' : ''}
});
`;

    return (
        <>
            <Script
                id="google-analytics-consent"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{ __html: consentScript }}
            />
            {consentGranted && <Script
                id="google-analytics-tag"
                src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
                strategy="lazyOnload"
            />}
            <PageViewTracker locale={locale} consentGranted={consentGranted} />
            <CookieConsent locale={locale} />
        </>
    );
}
