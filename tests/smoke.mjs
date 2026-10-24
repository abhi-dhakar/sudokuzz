import { chromium } from '@playwright/test';
(async()=>{
 const browser = await chromium.launch({headless:true});
 const page = await browser.newPage({viewport:{width:1440,height:900}});
 page.on('dialog', d=>d.accept());
const errors=[]; page.on('pageerror', e=>errors.push(e.message));
 for (const route of ['/', '/classic','/killer','/diagonal','/alphabet','/windoku','/samurai']) {
  await page.goto('http://localhost:3000'+route); await page.waitForSelector('.cell');
  console.log(route, await page.locator('.cell').count(), await page.locator('.mode-label').innerText());
 }
 await page.goto('http://localhost:3000'); await page.waitForSelector('.cell');
 await page.getByRole('button',{name:'Light theme',exact:true}).click();
 console.log('theme scope',await page.locator('.game-shell').getAttribute('class'));
 await page.getByRole('button',{name:'4×4',exact:true}).click();
 console.log('size', await page.locator('.cell').count());
 await page.locator('#hintBtn').click(); await page.locator('#undoBtn').click(); await page.locator('#redoBtn').click();
 await page.locator('#settingsBtn').click(); await page.getByRole('button',{name:'Rounded',exact:true}).click(); await page.locator('.modal-close').click();
 await page.setViewportSize({width:390,height:844});
 await page.goto('http://localhost:3000'); await page.waitForSelector('.cell');
 console.log('mobile', await page.locator('.board-shell').boundingBox(), await page.locator('.rbar').boundingBox());
 console.log('errors',errors); await browser.close(); if(errors.length) process.exit(1);
})();
