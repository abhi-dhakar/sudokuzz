import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
const browser = await chromium.launch();
const page = await browser.newPage({viewport:{width:1366,height:768}});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
const dialog = page.getByRole('alertdialog');
const keep = page.getByRole('button',{name:'Keep playing',exact:true});
const leave = page.getByRole('button',{name:'Leave game',exact:true});
async function ready(){await page.waitForSelector('.board-shell[aria-busy="false"]');}
async function enter(symbol='1'){
 const cell=page.locator('.cell:not(.given)').first();await cell.click();await page.keyboard.press(symbol);return cell;
}
async function cancelChange(action){
 const oldURL=page.url(), oldValues=await page.locator('.cell .val').allTextContents();
 await action(); await dialog.waitFor();
 assert.equal(page.url(),oldURL,'URL does not change before confirmation');
 assert.equal(await page.evaluate(()=>document.activeElement?.textContent),'Keep playing','safe action is focused');
 // Gameplay input must not leak through the modal.
 await page.keyboard.press('2');assert.deepEqual(await page.locator('.cell .val').allTextContents(),oldValues);
 await keep.click();assert.equal(await dialog.count(),0);
 assert.deepEqual(await page.locator('.cell .val').allTextContents(),oldValues,'Cancel retains board');
}
await page.goto('http://localhost:3000');await ready();
await page.getByRole('button',{name:'6×6',exact:true}).click();await ready();assert.equal(await dialog.count(),0,'unplayed size change is free');
await enter();
await cancelChange(()=>page.getByRole('button',{name:'4×4',exact:true}).click());
assert.equal(await page.locator('.cell').count(),36);
await cancelChange(()=>page.getByRole('button',{name:'Hard',exact:true}).click());
await cancelChange(()=>page.locator('.nav-cat').filter({hasText:'Killer'}).click());
await cancelChange(()=>page.getByRole('button',{name:'＋ New Game',exact:true}).click());
await page.getByRole('button',{name:'Light theme',exact:true}).click();assert.equal(await dialog.count(),0,'theme is safe');
await page.getByRole('button',{name:'4×4',exact:true}).click();await leave.click();await ready();assert.equal(await page.locator('.cell').count(),16);
await page.getByRole('button',{name:'Hard',exact:true}).click();await ready();assert.equal(await dialog.count(),0,'new puzzle resets dirty flag');
await enter();await page.locator('.nav-cat').filter({hasText:'Alphabet'}).click();await leave.click();await page.waitForURL('**/alphabet');await ready();
assert.ok((await page.locator('.mode-label').innerText()).includes('ALPHABET'));
await enter('A');
await cancelChange(()=>page.evaluate(()=>history.back()));
assert.ok(page.url().endsWith('/alphabet'));
await page.evaluate(()=>history.back());await dialog.waitFor();await leave.click();await page.waitForURL('http://localhost:3000/');await ready();
console.log('PASS: Back cancel and confirm preserve route/history');
// Forward navigation is also guarded.
await enter();await cancelChange(()=>page.evaluate(()=>history.forward()));
await page.evaluate(()=>history.forward());await dialog.waitFor();await leave.click();await page.waitForURL('**/alphabet');await ready();
// Reload uses the browser-owned beforeunload warning, not a fake custom dialog.
await enter('B');let nativeDialog;
page.once('dialog',async d=>{nativeDialog=d.type();await d.dismiss();});
await page.evaluate(()=>{location.reload();});
await page.waitForTimeout(300);assert.equal(nativeDialog,'beforeunload');assert.ok(page.url().endsWith('/alphabet'));
// History after multiple cancelled attempts is still navigable and not trapped.
await page.evaluate(()=>history.back());await dialog.waitFor();await page.keyboard.press('Escape');assert.equal(await dialog.count(),0);
// Completed puzzles should not warn: solve a 4x4 grid.
await page.getByRole('button',{name:'4×4',exact:true}).click();await leave.click();await ready();
const vals=await page.locator('.cell .val').allTextContents();
const board=vals.map(v=>v ? 'ABCD'.indexOf(v)+1 : 0);
function solve(a){const i=a.indexOf(0);if(i<0)return a;const r=Math.floor(i/4),c=i%4;for(let v=1;v<=4;v++){if(a.some((x,j)=>x===v&&(Math.floor(j/4)===r||j%4===c||(Math.floor(j/8)===Math.floor(r/2)&&Math.floor((j%4)/2)===Math.floor(c/2)))))continue;const b=[...a];b[i]=v;const res=solve(b);if(res)return res;}return null;}
const solution=solve(board);assert.ok(solution);
for(let i=0;i<16;i++)if(!vals[i]){await page.locator('.cell').nth(i).click();await page.keyboard.press('ABCD'[solution[i]-1]);}
await page.waitForSelector('.win.show');await page.locator('.nav-cat').filter({hasText:'Classic'}).click();await page.waitForURL('**/classic');await ready();assert.equal(await dialog.count(),0,'completed puzzle can be left freely');
assert.deepEqual(errors,[]);console.log('PASS: category, size, difficulty, restart, safe changes, letters, native reload warning, Forward, Escape, completed games');
await browser.close();
