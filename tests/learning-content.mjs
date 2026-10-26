import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1440,height:1000}});
const errors=[];page.on('pageerror',error=>errors.push(error.message));
for(const path of ['/', '/classic','/killer','/diagonal','/alphabet','/windoku','/samurai']) {
 const response=await page.goto('http://localhost:3000'+path);
 assert.equal(response.status(),200);
 assert.equal(await page.locator('h1').count(),1);
 assert.equal(await page.locator('.lesson-row').count(),3);
 assert.equal(await page.locator('.lesson-diagram[role="img"]').count(),3);
 assert.equal(await page.locator('.learn-fact').count(),3);
 assert.equal(await page.locator('.learn-faq-item').count(),3);
 assert.equal(await page.locator('.learn-variant-link').count(),6);
 const rowStyles = await page.locator('.lesson-row').first().evaluate(e => { const s=getComputedStyle(e); return {display:s.display,padding:s.paddingTop,gap:s.gap,borderTop:s.borderTopWidth}; });
 assert.equal(rowStyles.display,'grid','Tailwind layout is compiled and loaded');
 assert.equal(rowStyles.padding,'50px','Tailwind spacing is applied');
 assert.equal(rowStyles.gap,'72px','desktop Tailwind breakpoint is applied');
 assert.equal(rowStyles.borderTop,'0px','border reset does not outline the entire lesson');
 assert.equal(await page.locator('.learn-board, .learn-samurai').first().evaluate(e=>getComputedStyle(e).display),'grid','diagram grid styles are present');
 assert.equal(await page.locator('h1').evaluate(e=>getComputedStyle(e).fontSize),'45px','heading styles are present');

 assert.ok((await page.locator('meta[name="description"]').getAttribute('content')).length>80);
 // Pages carry several JSON-LD blocks (FAQPage plus WebSite/BreadcrumbList).
 const blocks=await page.locator('script[type="application/ld+json"]').allTextContents();
 const parsed=blocks.map(raw=>JSON.parse(raw));
 const structuredData=parsed.find(block=>block['@type']==='FAQPage');
 assert.ok(structuredData,'FAQPage structured data is present');
 assert.equal(structuredData.mainEntity.length,3);
 const firstCopy=await page.locator('.lesson-copy').nth(0).boundingBox(),firstBoard=await page.locator('.lesson-figure').nth(0).boundingBox();
 assert.ok(firstCopy.x<firstBoard.x,'first lesson text on left');
 const secondCopy=await page.locator('.lesson-copy').nth(1).boundingBox(),secondBoard=await page.locator('.lesson-figure').nth(1).boundingBox();
 assert.ok(secondBoard.x<secondCopy.x,'second lesson board on left');
 console.log('PASS',path,await page.title());
}
await page.goto('http://localhost:3000/classic');
await page.locator('.lesson-row').first().scrollIntoViewIfNeeded();
await page.setViewportSize({width:390,height:844});
await page.locator('.lesson-row').first().scrollIntoViewIfNeeded();
assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'no mobile horizontal overflow');
for(let i=0;i<3;i++){
 const text=await page.locator('.lesson-copy').nth(i).boundingBox(),board=await page.locator('.lesson-figure').nth(i).boundingBox();
 assert.ok(board.y>text.y,'mobile copy then board');
}
const title=await page.locator('.learn-faq-item').nth(1).locator('summary');await title.click();
assert.equal(await page.locator('.learn-faq-item').nth(1).getAttribute('open'),'');
// Plain HTML without JavaScript must include the actual guides and diagrams.
const noJS=await browser.newContext({javaScriptEnabled:false});const staticPage=await noJS.newPage();
await staticPage.goto('http://localhost:3000/windoku');
assert.ok((await staticPage.locator('h1').innerText()).includes('Windoku'));
assert.equal(await staticPage.locator('.lesson-diagram').count(),3);
assert.equal(await staticPage.locator('.learn-faq-item').count(),3);
assert.deepEqual(errors,[]);console.log('PASS: alternating layout, mobile layout, accessible diagrams, FAQ controls, and crawlable server-rendered content');
await browser.close();
