import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
const browser = await chromium.launch();
const page = await browser.newPage({viewport:{width:1366,height:768}});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
async function assertReveal(label,allowed) {
 await page.waitForSelector('.board-shell.is-shuffling .puzzle-shuffle-glyph');
 const values=await page.locator('.cell .val').allTextContents();
 const first=await page.locator('.puzzle-shuffle-glyph').first().textContent();
 assert.ok(allowed.includes(first),label+' symbol set');
 // Do not assume a transient 900 ms effect survives multiple browser round trips
 // while a large Samurai route is compiling. Observe a changed glyph or settlement.
 await page.waitForFunction(first => {
  const glyph = document.querySelector('.puzzle-shuffle-glyph');
  return glyph ? glyph.textContent !== first : document.querySelector('.board-shell')?.getAttribute('aria-busy') === 'false';
 }, first);
 await page.waitForSelector('.board-shell[aria-busy="false"]');
 assert.equal(await page.locator('.puzzle-shuffle-glyph').count(),0,label+' clears');
 assert.deepEqual(await page.locator('.cell .val').allTextContents(),values,label+' does not change puzzle');
 console.log('PASS',label);
}
await page.goto('http://localhost:3000');await assertReveal('initial puzzle','123456789');
await page.getByRole('button',{name:'＋ New Game',exact:true}).click();await assertReveal('new game','123456789');
await page.getByRole('button',{name:'6×6',exact:true}).click();await assertReveal('grid change','123456');
await page.getByRole('button',{name:'Hard',exact:true}).click();await assertReveal('difficulty change','123456');
await page.locator('.nav-cat').filter({hasText:'Alphabet'}).click();await assertReveal('category / alphabet letters','ABCDEFGHI');
await page.locator('.nav-cat').filter({hasText:'Samurai'}).click();await assertReveal('all Samurai grids','123456789');
await page.getByRole('button',{name:'＋ New Game',exact:true}).click();
await page.waitForSelector('.is-shuffling');await page.locator('.samurai-grid .cell').first().click();
assert.equal(await page.locator('.puzzle-shuffle-glyph').count(),0,'interaction skips');
await page.emulateMedia({reducedMotion:'reduce'});await page.reload();
await page.waitForSelector('.board-shell[aria-busy="false"]');
assert.equal(await page.locator('.puzzle-shuffle-glyph').count(),0,'respects reduced motion');
assert.deepEqual(errors,[]);
await browser.close();
