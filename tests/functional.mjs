import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const browser = await chromium.launch();
const page = await browser.newPage({viewport:{width:1366,height:768}});
page.on('dialog', d=>d.accept());
const errors=[];page.on('pageerror',e=>errors.push(e.message));
const hydrationErrors=[];page.on('console',m=>{if(m.type()==='error'&&/hydrated|hydration/i.test(m.text()))hydrationErrors.push(m.text());});
await page.goto('http://localhost:3000');await page.waitForSelector('.cell');
assert.equal(await page.locator('.nav-cat[aria-current="page"]').innerText(),'Classic');
assert.equal(await page.locator('.game-shell').getAttribute('class'),'game-shell theme-dark');
assert.equal(await page.evaluate(()=>document.documentElement.dataset.theme),'dark');
const contentColor=await page.locator('.page-content').evaluate(x=>getComputedStyle(x).color);
await page.getByRole('button',{name:'Light theme',exact:true}).click();await page.waitForTimeout(350);
// Themes apply to the whole site now: content below the game restyles too.
assert.notEqual(await page.locator('.page-content').evaluate(x=>getComputedStyle(x).color),contentColor);
assert.equal(await page.evaluate(()=>document.documentElement.dataset.theme),'light');
assert.equal(await page.locator('.game-shell').evaluate(x=>getComputedStyle(x).getPropertyValue('--cell-bg').trim()),'#fbfcfe');
assert.equal(await page.locator('.game-shell').evaluate(x=>getComputedStyle(x).getPropertyValue('--line-hard').trim()),'#2563eb');
await page.reload();await page.waitForSelector('.theme-light .cell');
assert.equal(await page.locator('.theme-toggle[aria-pressed="true"]').getAttribute('title'),'Light');
await page.evaluate(()=>window.scrollTo(0,500));
await page.getByRole('link',{name:'Killer',exact:true}).first().click();
await page.waitForURL('**/killer');
await page.waitForFunction(()=>window.scrollY===0);
await page.getByRole('link',{name:'Classic',exact:true}).first().click();
await page.waitForURL('**/classic');
await page.getByRole('button',{name:'4×4',exact:true}).click();assert.equal(await page.locator('.cell').count(),16);
const cells=await page.locator('.cell .val').allTextContents();
const board=cells.map(v=>Number(v)||0);
function solve(a){const i=a.indexOf(0);if(i<0)return a;const r=Math.floor(i/4),c=i%4;for(let v=1;v<=4;v++){if(a.some((x,j)=>x===v&&(Math.floor(j/4)===r||j%4===c||(Math.floor(j/8)===Math.floor(r/2)&&Math.floor((j%4)/2)===Math.floor(c/2)))))continue;const b=[...a];b[i]=v;const res=solve(b);if(res)return res;}return null;}
const sol=solve(board);assert.ok(sol);
const empty=board.indexOf(0), cell=page.locator('.cell').nth(empty);
await cell.click();await page.locator('#noteBtn').click();await page.keyboard.press(String(sol[empty]));
assert.equal(await cell.locator('.notes').innerText(),String(sol[empty]));
await page.locator('#noteBtn').click();await cell.click();await page.keyboard.press(String(sol[empty]));
assert.equal(await cell.locator('.val').innerText(),String(sol[empty]));
await page.locator('#undoBtn').click();assert.equal(await cell.locator('.val').innerText(),'');
await page.locator('#redoBtn').click();assert.equal(await cell.locator('.val').innerText(),String(sol[empty]));
await page.locator('.newgame').last().click();
if (await page.getByRole('alertdialog').isVisible()) await page.getByRole('button',{name:'Leave game',exact:true}).click();
assert.equal(await page.locator('.cell').count(),16);
await page.getByRole('button',{name:'16×16',exact:true}).click();assert.equal(await page.locator('.cell').count(),256);
await page.locator('.newgame').last().click();
if (await page.getByRole('alertdialog').isVisible()) await page.getByRole('button',{name:'Leave game',exact:true}).click();
assert.equal(await page.locator('.cell').count(),256);
await page.goto('http://localhost:3000/classic');await page.waitForSelector('.cell');
await page.getByRole('button',{name:'4×4',exact:true}).click();
const values=await page.locator('.cell .val').allTextContents(); const solution=solve(values.map(v=>Number(v)||0));
for(let i=0;i<16;i++)if(!values[i]){await page.locator('.cell').nth(i).click();await page.keyboard.press(String(solution[i]));}
await page.waitForSelector('.win.show');
await page.goto('http://localhost:3000/samurai');await page.waitForSelector('.samurai-grid');
// Central top-left box and top-left grid bottom-right box are the same nine cells.
for(let r=0;r<3;r++)for(let c=0;c<3;c++){
 const a=await page.locator('.samurai-grid').nth(0).locator('.cell .val').nth((6+r)*9+6+c).innerText();
 const b=await page.locator('.samurai-grid').nth(4).locator('.cell .val').nth(r*9+c).innerText();assert.equal(a,b);
}
await page.goto('http://localhost:3000');await page.waitForSelector('.cell');
await page.getByRole('button',{name:'Toggle fullscreen'}).click();
await page.waitForFunction(()=>!!document.fullscreenElement||document.querySelector('.game-shell.expanded'));
assert.ok(await page.evaluate(()=>!!document.fullscreenElement||document.querySelector('.game-shell.expanded')));
await page.getByRole('button',{name:'Toggle fullscreen'}).click();
await page.waitForFunction(()=>!document.fullscreenElement&&!document.querySelector('.game-shell.expanded'));
for(const [width,height] of [[1440,900],[1024,768],[768,768],[390,844],[390,667],[320,568]]){
 await page.setViewportSize({width,height});await page.waitForTimeout(100);
 const rect=await page.locator('.board-shell').boundingBox();assert.ok(rect.y+rect.height<=height+1,`${width} board bottom`);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${width} horizontal overflow`);
}
const templates=JSON.parse(fs.readFileSync('lib/variant-solutions.json'));
for (const [key,sol] of Object.entries(templates)) {
 const [category,num]=key.split('-'),n=+num,bw=n===6?3:Math.sqrt(n),bh=n===6?2:bw;
 const groups=[];for(let r=0;r<n;r++)groups.push(Array.from({length:n},(_,c)=>r*n+c));
 for(let c=0;c<n;c++)groups.push(Array.from({length:n},(_,r)=>r*n+c));
 for(let r=0;r<n;r+=bh)for(let c=0;c<n;c+=bw)groups.push(Array.from({length:bh},(_,dr)=>Array.from({length:bw},(_,dc)=>(r+dr)*n+c+dc)).flat());
 if(category==='diagonal')groups.push(Array.from({length:n},(_,i)=>i*n+i),Array.from({length:n},(_,i)=>i*n+n-1-i));
 else for(const r of n===9?[1,5]:[1,6,11])for(const c of n===9?[1,5]:[1,6,11])groups.push(Array.from({length:bh},(_,dr)=>Array.from({length:bw},(_,dc)=>(r+dr)*n+c+dc)).flat());
 for(const g of groups)assert.equal(new Set(g.map(i=>sol[i])).size,n,key);
}
assert.deepEqual(errors,[]);
assert.deepEqual(hydrationErrors,[],'no hydration mismatch console errors');
console.log('PASS: routes, theme scope/persistence, notes, keyboard, history, grid sizes, new game, win, Samurai overlaps, fullscreen, responsive fit, variant constraints.');
await browser.close();
