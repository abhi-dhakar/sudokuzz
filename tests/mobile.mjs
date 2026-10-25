import assert from 'node:assert/strict';
import { chromium, webkit, devices } from '@playwright/test';

// Run against `npm run start` after a production build.
const baseURL = process.env.BASE_URL || 'http://localhost:3000';
for (const [engine, device] of [[chromium, devices['Pixel 7']], [webkit, devices['iPhone 13']]]) {
    const browser = await engine.launch();
    try {
        const context = await browser.newContext({ ...device });
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        for (const route of ['/', '/classic', '/killer', '/diagonal', '/alphabet', '/windoku', '/samurai']) {
            await page.goto(`${baseURL}${route}`);
            await page.waitForSelector('.cell');
            await page.evaluate(() => document.fonts.ready);
            await page.locator('.board-shell').click(); // Skip shuffle, not a timed sleep.
            assert.equal(await page.locator('.cell').count(), route === '/samurai' ? 405 : 81);
            const metrics = await page.evaluate(() => {
                const body = getComputedStyle(document.body);
                const value = document.querySelector('.cell.given .val');
                return {
                    loadedFont: [...document.fonts].some(font => font.status === 'loaded' && body.fontFamily.includes(font.family.replaceAll('"', ''))),
                    digitSize: parseFloat(getComputedStyle(value).fontSize),
                    overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
                    themeColor: document.querySelector('meta[name="theme-color"]').content,
                    colorScheme: getComputedStyle(document.documentElement).colorScheme,
                };
            });
            assert.ok(metrics.loadedFont, `${route}: bundled font loaded`);
            assert.ok(metrics.digitSize >= 7, `${route}: digits have usable size`);
            assert.equal(metrics.overflow, false, `${route}: no horizontal overflow`);
            assert.equal(metrics.themeColor, '#f6f7fb');
            assert.equal(await page.locator('html').evaluate(el => getComputedStyle(el).backgroundColor), 'rgb(246, 247, 251)');
            assert.equal(await page.locator('meta[name="apple-mobile-web-app-status-bar-style"]').getAttribute('content'), 'default');
            assert.equal(metrics.colorScheme, 'dark');
        }
        await page.getByRole('button', { name: 'Open settings', exact: true }).click();
        await page.getByRole('button', { name: 'Light', exact: true }).click();
        await page.waitForFunction(() => document.querySelector('meta[name="theme-color"]').content === '#f6f7fb');
        await page.reload();
        await page.waitForSelector('.cell');
        assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
        assert.equal(await page.locator('meta[name="theme-color"]').getAttribute('content'), '#f6f7fb');
        assert.equal(await page.locator('html').evaluate(el => getComputedStyle(el).colorScheme), 'light');
        await page.setViewportSize({ width: 844, height: 390 });
        assert.ok(await page.locator('.board-shell').isVisible());
        assert.deepEqual(errors, []);
        await context.close();
        console.log(`PASS: ${engine.name()} mobile fonts, routes, themes, viewport and rotation`);
    } finally {
        await browser.close();
    }
}
