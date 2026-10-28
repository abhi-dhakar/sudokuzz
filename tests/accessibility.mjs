import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const BASE = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const browser = await chromium.launch({ headless: true });

try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(BASE, { waitUntil: 'networkidle' });
    assert.equal(await page.title(), 'Free Sudoku Online – Play 6 Sudoku Variants | Sudokuzz');
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    assert.ok(description.length >= 140 && description.length <= 160);

    const initiallySelected = await page.locator('#board [role="gridcell"][aria-selected="true"]').getAttribute('aria-label');
    await page.keyboard.press('ArrowRight');
    const movedSelection = await page.locator('#board [role="gridcell"][aria-selected="true"]').getAttribute('aria-label');
    assert.notEqual(movedSelection, initiallySelected, 'arrow keys move the selected Sudoku cell');

    await page.keyboard.press('Tab');
    const skip = page.locator('.skip-link');
    assert.equal(await page.evaluate(() => document.activeElement?.classList.contains('skip-link')), true);
    assert.ok((await skip.boundingBox()).y >= 0, 'skip link becomes visible on keyboard focus');
    await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'main-content');
    assert.equal(new URL(page.url()).hash, '#main-content');

    await page.goto(BASE, { waitUntil: 'networkidle' });
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    const focusStyle = await page.evaluate(() => {
        const active = document.activeElement;
        const style = active ? getComputedStyle(active) : null;
        return { name: active?.getAttribute('aria-label'), outlineStyle: style?.outlineStyle, outlineWidth: style?.outlineWidth };
    });
    assert.equal(focusStyle.name, 'Sudokuzz home');
    assert.equal(focusStyle.outlineStyle, 'solid');
    assert.notEqual(focusStyle.outlineWidth, '0px');

    await page.locator('footer').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => [...document.images].every((image) => image.complete && image.naturalWidth > 0));
    const imageAudit = await page.locator('img').evaluateAll((images) => images.map((image) => ({
        altPresent: image.hasAttribute('alt'),
        alt: image.getAttribute('alt'),
        width: image.naturalWidth,
        height: image.naturalHeight,
    })));
    assert.ok(imageAudit.every((image) => image.altPresent), 'all images have an alt attribute');
    assert.ok(imageAudit.every((image) => image.width > 0 && image.height > 0), 'logo image loads');
    assert.ok(imageAudit.every((image) => image.alt === ''), 'logo is decorative beside the accessible brand link');

    await page.goto(`${BASE}/ja`, { waitUntil: 'networkidle' });
    assert.equal(await page.locator('.skip-link').innerText(), 'メインコンテンツへスキップ');

    console.log('PASS: skip link, Sudoku arrow-key movement, keyboard focus visibility, image alternatives, and localized skip text.');
} finally {
    await browser.close();
}
