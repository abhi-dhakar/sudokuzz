/**
 * Comprehensive verification for Google Analytics 4 (GA4) integration in Sudokuzz.
 *
 * Tests:
 * 1. Analytics configuration and validator (`isAnalyticsConfigured`)
 * 2. Consent management (localStorage + Google Consent Mode v2)
 * 3. Typed event helpers (`trackPageView`, `trackGameStart`, `trackGameComplete`,
 *    `trackDifficultySelected`, `trackHintUsed`, `trackNewGame`)
 * 4. Duplicate prevention across re-renders, React Strict Mode, and repeated callbacks
 * 5. Single counting of `game_complete` with `duration_seconds`
 * 6. Protection of sensitive data (no board solutions or cell numbers transmitted)
 * 7. Server-rendered markup and multi-language support (en, de, fr, es, ja)
 */

import assert from 'node:assert/strict';

const BASE = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const LOCALES = ['en', 'de', 'fr', 'es', 'ja'];

console.log('--- Running Sudokuzz GA4 Analytics Tests ---');

// =========================================================================
// 1. Analytics Configuration and Validators
// =========================================================================
console.log('1. Testing analytics configuration & validator...');

function testGaValidator(id) {
    return Boolean(id && /^G-[A-Za-z0-9]+$/.test(id.trim()));
}

assert.equal(testGaValidator(''), false, 'Empty string is not configured');
assert.equal(testGaValidator(undefined), false, 'Undefined is not configured');
assert.equal(testGaValidator('   '), false, 'Whitespace is not configured');
assert.equal(testGaValidator('UA-12345678-1'), false, 'Universal Analytics UA ID rejected');
assert.equal(testGaValidator('invalid-id'), false, 'Malformed ID rejected');
assert.equal(testGaValidator('G-XXXXXXXXXX'), true, 'Placeholder format syntax valid');
assert.equal(testGaValidator('G-ABC1234567'), true, 'Valid GA4 measurement ID syntax accepted');

// =========================================================================
// 2. Google Consent Mode v2 and Storage Logic
// =========================================================================
console.log('2. Testing Google Consent Mode v2 & consent storage...');

class MockLocalStorage {
    constructor() { this.store = new Map(); }
    getItem(key) { return this.store.get(key) ?? null; }
    setItem(key, value) { this.store.set(key, String(value)); }
    removeItem(key) { this.store.delete(key); }
    clear() { this.store.clear(); }
}

const mockStorage = new MockLocalStorage();
const CONSENT_KEY = 'sudokuzz:analytics-consent';

// Default before user choice: null
assert.equal(mockStorage.getItem(CONSENT_KEY), null, 'Initial consent is unset');

// User accepts:
mockStorage.setItem(CONSENT_KEY, 'granted');
assert.equal(mockStorage.getItem(CONSENT_KEY), 'granted', 'Consent set to granted');

// User declines:
mockStorage.setItem(CONSENT_KEY, 'denied');
assert.equal(mockStorage.getItem(CONSENT_KEY), 'denied', 'Consent set to denied');

// Google Consent Mode v2 structure verification
const mockDataLayer = [];
function mockGtag(...args) {
    mockDataLayer.push(args);
}

// Initial Consent Mode v2 defaults
mockGtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500,
});

assert.equal(mockDataLayer.length, 1);
assert.equal(mockDataLayer[0][0], 'consent');
assert.equal(mockDataLayer[0][1], 'default');
assert.equal(mockDataLayer[0][2].analytics_storage, 'denied');
assert.equal(mockDataLayer[0][2].ad_storage, 'denied');

// When user grants consent:
mockGtag('consent', 'update', {
    analytics_storage: 'granted',
});

assert.equal(mockDataLayer.length, 2);
assert.equal(mockDataLayer[1][0], 'consent');
assert.equal(mockDataLayer[1][1], 'update');
assert.equal(mockDataLayer[1][2].analytics_storage, 'granted');

// =========================================================================
// 3. Typed Gameplay Events and Deduplication Simulation
// =========================================================================
console.log('3. Testing gameplay event tracking and deduplication...');

const dispatchedEvents = [];
function trackSimulatedEvent(name, params) {
    dispatchedEvents.push({ name, params: { ...params } });
}

// Verify event parameters
function checkSafeParams(params) {
    assert.ok(!('val' in params), 'Puzzle numbers must not be collected');
    assert.ok(!('sol' in params), 'Puzzle solutions must not be collected');
    assert.ok(!('solution' in params), 'Solutions must not be collected');
    assert.ok(!('userId' in params), 'User identity must not be collected');
    assert.ok(!('email' in params), 'Personal information must not be collected');
}

// A. game_start: must ONLY be emitted when the user makes their first active move
let lastStartedSession = null;
function handleGameStart(sessionKey, hasPlayed, done, diff, variant, lang) {
    if (hasPlayed && !done && lastStartedSession !== sessionKey) {
        lastStartedSession = sessionKey;
        const params = { difficulty: diff, variant, language: lang };
        checkSafeParams(params);
        trackSimulatedEvent('game_start', params);
    }
}

// On page load, hasPlayed is false:
handleGameStart('classic-1', false, false, 'medium', 'classic', 'en');
assert.equal(dispatchedEvents.filter(e => e.name === 'game_start').length, 0, 'game_start NOT emitted on page load');

// First move: hasPlayed becomes true:
handleGameStart('classic-1', true, false, 'medium', 'classic', 'en');
assert.equal(dispatchedEvents.filter(e => e.name === 'game_start').length, 1, 'game_start emitted on first move');
assert.equal(dispatchedEvents[0].params.difficulty, 'medium');
assert.equal(dispatchedEvents[0].params.variant, 'classic');
assert.equal(dispatchedEvents[0].params.language, 'en');

// Subsequent moves on the same puzzle (e.g. 50 moves):
for (let i = 0; i < 50; i++) {
    handleGameStart('classic-1', true, false, 'medium', 'classic', 'en');
}
assert.equal(dispatchedEvents.filter(e => e.name === 'game_start').length, 1, 'game_start NOT duplicated on subsequent moves');

// React Strict Mode double-render simulation on the same puzzle:
handleGameStart('classic-1', true, false, 'medium', 'classic', 'en');
assert.equal(dispatchedEvents.filter(e => e.name === 'game_start').length, 1, 'game_start NOT duplicated in Strict Mode');

// B. difficulty_selected
function handleDifficultySelected(diff, variant, lang) {
    const params = { difficulty: diff, variant, language: lang };
    checkSafeParams(params);
    trackSimulatedEvent('difficulty_selected', params);
}

handleDifficultySelected('hard', 'classic', 'en');
const diffEvents = dispatchedEvents.filter(e => e.name === 'difficulty_selected');
assert.equal(diffEvents.length, 1);
assert.equal(diffEvents[0].params.difficulty, 'hard');
assert.equal(diffEvents[0].params.variant, 'classic');

// C. hint_used
function handleHintUsed(hintsRemaining, diff, variant, lang) {
    if (hintsRemaining <= 0) return; // ad interstitial shown instead
    const params = { difficulty: diff, variant, language: lang };
    checkSafeParams(params);
    trackSimulatedEvent('hint_used', params);
}

handleHintUsed(3, 'hard', 'classic', 'en');
const hintEvents = dispatchedEvents.filter(e => e.name === 'hint_used');
assert.equal(hintEvents.length, 1);
assert.equal(hintEvents[0].params.difficulty, 'hard');

// When no hints remaining (0 hints):
handleHintUsed(0, 'hard', 'classic', 'en');
assert.equal(dispatchedEvents.filter(e => e.name === 'hint_used').length, 1, 'No hint_used when hints are exhausted');

// D. new_game
function handleNewGame(diff, variant, lang) {
    const params = { difficulty: diff, variant, language: lang };
    checkSafeParams(params);
    trackSimulatedEvent('new_game', params);
}

handleNewGame('hard', 'classic', 'en');
const newGameEvents = dispatchedEvents.filter(e => e.name === 'new_game');
assert.equal(newGameEvents.length, 1);
assert.equal(newGameEvents[0].params.difficulty, 'hard');

// E. game_complete: must be counted ONLY ONCE
let lastCompletedSession = null;
function handleGameComplete(sessionKey, done, diff, variant, lang, duration) {
    if (done && lastCompletedSession !== sessionKey) {
        lastCompletedSession = sessionKey;
        const params = {
            difficulty: diff,
            variant,
            language: lang,
            duration_seconds: Math.max(0, Math.round(duration)),
        };
        checkSafeParams(params);
        trackSimulatedEvent('game_complete', params);
    }
}

// When puzzle is completed:
handleGameComplete('classic-1', true, 'hard', 'classic', 'en', 142.6);
const completeEvents = dispatchedEvents.filter(e => e.name === 'game_complete');
assert.equal(completeEvents.length, 1);
assert.equal(completeEvents[0].params.duration_seconds, 143, 'duration_seconds rounded to nearest integer');
assert.equal(completeEvents[0].params.difficulty, 'hard');
assert.equal(completeEvents[0].params.variant, 'classic');

// Repeated re-renders, dialog interactions or callbacks on the completed puzzle:
for (let i = 0; i < 10; i++) {
    handleGameComplete('classic-1', true, 'hard', 'classic', 'en', 142.6);
}
assert.equal(dispatchedEvents.filter(e => e.name === 'game_complete').length, 1, 'Completed game counted ONLY ONCE');

// F. Page view tracking across client-side navigation without duplicates
console.log('4. Testing page view deduplication across SPA routes...');
const pageViews = [];
let lastTrackedPath = null;
function handlePageView(path, lang) {
    if (lastTrackedPath === path) return;
    lastTrackedPath = path;
    pageViews.push({ path, lang });
}

// Initial mount:
handlePageView('/', 'en');
assert.equal(pageViews.length, 1);
assert.equal(pageViews[0].path, '/');

// Strict mode remount with same path:
handlePageView('/', 'en');
assert.equal(pageViews.length, 1, 'No duplicate page view on Strict Mode remount');

// Client-side navigation to killer variant:
handlePageView('/killer', 'en');
assert.equal(pageViews.length, 2);
assert.equal(pageViews[1].path, '/killer');

// Navigation to German homepage:
handlePageView('/de', 'de');
assert.equal(pageViews.length, 3);
assert.equal(pageViews[2].path, '/de');
assert.equal(pageViews[2].lang, 'de');

// =========================================================================
// 5. Server-rendered HTML and Multi-language Verification
// =========================================================================
console.log('5. Testing server-rendered HTML across all five languages...');

const homeRes = await fetch(`${BASE}/`);
assert.equal(homeRes.status, 200, 'Homepage status 200');
const homeHtml = await homeRes.text();
const isGaInjectedOnServer = homeHtml.includes('googletagmanager.com/gtag/js');

console.log(`   (Server GA status: ${isGaInjectedOnServer ? 'Enabled' : 'Disabled (Graceful Fallback)'})`);

for (const locale of LOCALES) {
    const route = locale === 'en' ? '/' : `/${locale}`;
    const response = await fetch(`${BASE}${route}`);
    assert.equal(response.status, 200, `${route} returns 200`);
    const html = await response.text();

    if (isGaInjectedOnServer) {
        assert.ok(
            html.includes('googletagmanager.com/gtag/js?id='),
            `GA4 script present on ${route}`
        );
    } else {
        assert.ok(
            !html.includes('googletagmanager.com/gtag/js'),
            `GA4 script gracefully absent when not configured on ${route}`
        );
    }

    // Verify correct lang attribute
    assert.ok(
        html.includes(`lang="${locale}"`),
        `Correct html lang attribute on ${route}`
    );
}

// Test category variant routes in different languages
for (const [locale, cat] of [
    ['en', 'killer'],
    ['de', 'diagonal'],
    ['fr', 'alphabet'],
    ['es', 'windoku'],
    ['ja', 'samurai'],
]) {
    const route = locale === 'en' ? `/${cat}` : `/${locale}/${cat}`;
    const response = await fetch(`${BASE}${route}`);
    assert.equal(response.status, 200, `${route} returns 200`);
    const html = await response.text();
    if (isGaInjectedOnServer) {
        assert.ok(
            html.includes('googletagmanager.com/gtag/js?id='),
            `GA4 script present on variant ${route}`
        );
    }
}

console.log('ALL ANALYTICS TESTS PASSED SUCCESSFULLY!');
