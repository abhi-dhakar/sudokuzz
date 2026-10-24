'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Cell from './Cell';
import { useGameGuard } from './GameGuard';
import { usePuzzleShuffle } from './usePuzzleShuffle';
import variantSolutions from '@/lib/variant-solutions.json';
import SettingsModal from './SettingsModal';

export type Category = 'classic' | 'killer' | 'diagonal' | 'alphabet' | 'windoku' | 'samurai';
export type GridSize = '4x4' | '6x6' | '9x9' | '12x12' | '16x16' | '5-grid';
export type Diff = 'easy' | 'medium' | 'hard' | 'expert';
export type BoardStyle = 'classic' | 'rounded' | 'minimal' | 'bold' | 'paper';

const CATEGORY_CONFIG = {
    classic: { name: 'Classic', grids: ['4x4', '6x6', '9x9', '12x12', '16x16'] as GridSize[], defaultGrid: '9x9' as GridSize },
    killer: { name: 'Killer', grids: ['4x4', '6x6', '9x9', '16x16'] as GridSize[], defaultGrid: '9x9' as GridSize },
    diagonal: { name: 'Diagonal', grids: ['4x4', '6x6', '9x9', '16x16'] as GridSize[], defaultGrid: '9x9' as GridSize },
    windoku: { name: 'Windoku', grids: ['9x9', '16x16'] as GridSize[], defaultGrid: '9x9' as GridSize },
    alphabet: { name: 'Alphabet', grids: ['4x4', '6x6', '9x9', '16x16'] as GridSize[], defaultGrid: '9x9' as GridSize },
    samurai: { name: 'Samurai', grids: ['5-grid' as GridSize], defaultGrid: '5-grid' as GridSize }
} as const;

const BOX: Record<number, { bw: number; bh: number }> = {
    4: { bw: 2, bh: 2 },
    6: { bw: 3, bh: 2 },
    9: { bw: 3, bh: 3 },
    12: { bw: 4, bh: 3 },
    16: { bw: 4, bh: 4 },
    25: { bw: 5, bh: 5 }
};

const RATIO = { easy: 0.55, medium: 0.44, hard: 0.33, expert: 0.25 };
const DIFFICULTIES: Diff[] = ['easy', 'medium', 'hard', 'expert'];

type Snap = { i: number; v: number; n: string[] } | { mode: 'samurai'; g: number; i: number; v: number; n: string[] };

type GridData = { sol: number[]; given: boolean[]; val: number[]; notes: string[][] };
type SamuraiData = { grids: GridData[]; activeG: number; activeI: number };
type Cage = { cells: number[]; sum: number };

interface GameState {
    puzzleId: number;
    hasPlayed: boolean;
    category: Category;
    gridSize: GridSize;
    diff: Diff;
    N: number;
    BW: number;
    BH: number;
    CH: string;
    sol: number[];
    given: boolean[];
    val: number[];
    notes: string[][];
    sel: number;
    mistakes: number;
    hints: number;
    noteMode: boolean;
    done: boolean;
    t: number;
    undoStack: Snap[];
    redoStack: Snap[];
    samuraiData: SamuraiData | null;
    killerCages: Cage[] | null;
}

function shuffle<T>(a: T[]): T[] {
    for (let i = a.length - 1; i > 0; i--) {
        const j = (Math.random() * (i + 1)) | 0;
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function range(n: number): number[] {
    return [...Array(n).keys()];
}

function parseGridSize(s: GridSize): number {
    if (s === '5-grid') return 9;
    return parseInt(s.split('x')[0], 10);
}

function getCharset(category: Category, n: number): string {
    if (category === 'alphabet') return 'ABCDEFGHIJKLMNOPQRSTUVWXY'.slice(0, n);
    if (n <= 9) return '123456789'.slice(0, n);
    if (n === 12) return '123456789ABC';
    if (n === 16) return '0123456789ABCDEF';
    if (n === 25) return '123456789ABCDEFGHIJKLMNOP';
    return '123456789'.slice(0, n);
}

function gridDisplayLabel(gs: GridSize): string {
    if (gs === '5-grid') return '5-Grid';
    return gs.replace('x', '×');
}


function buildSolution(n: number, bw: number, bh: number): number[] {
    const pat = (r: number, c: number) => (bw * (r % bh) + Math.floor(r / bh) + c) % n;
    const rows = shuffle(range(n / bh)).flatMap((b) => shuffle(range(bh)).map((r) => b * bh + r));
    const cols = shuffle(range(n / bw)).flatMap((s) => shuffle(range(bw)).map((c) => s * bw + c));
    const nums = shuffle(range(n)).map((x) => x + 1);
    const g: number[] = [];
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) g[r * n + c] = nums[pat(rows[r], cols[c])];
    return g;
}

function makePuzzle(n: number, bw: number, bh: number, d: Diff, variant: Category = 'classic'): { sol: number[]; given: boolean[]; val: number[]; notes: string[][] } {
    const template = (variantSolutions as Record<string, number[]>)[`${variant}-${n}`];
    const symbols = shuffle(range(n)).map(x => x + 1);
    const s = template ? template.map(v => symbols[v - 1]) : buildSolution(n, bw, bh);
    const total = n * n;
    const clues = Math.round(total * RATIO[d]);
    const g = Array(total).fill(true);
    let remaining = total;
    // Remove a clue only when the puzzle still has exactly one solution.
    // A bounded search preserves responsiveness on larger boards.
    for (const i of shuffle(range(total))) {
        if (remaining <= clues) break;
        g[i] = false;
        if (uniqueSolution(s.map((v,k) => g[k] ? v : 0), n, bw, bh, variant)) remaining--;
        else g[i] = true;
    }
    const v = g.map((isG, i) => (isG ? s[i] : 0));
    const nt = Array.from({ length: total }, () => Array(n).fill(''));
    return { sol: s, given: g, val: v, notes: nt };
}

function uniqueSolution(values: number[], n: number, bw: number, bh: number, category: Category): boolean {
 const groups: number[][] = [];
 for (let r=0;r<n;r++) groups.push(range(n).map(c=>r*n+c));
 for (let c=0;c<n;c++) groups.push(range(n).map(r=>r*n+c));
 for (let r=0;r<n;r+=bh) for (let c=0;c<n;c+=bw) groups.push(range(bh).flatMap(dr=>range(bw).map(dc=>(r+dr)*n+c+dc)));
 groups.push(...extraGroups(category,n));
 const membership = range(n*n).map(i=>groups.flatMap((g,k)=>g.includes(i)?[k]:[]));
 const masks = groups.map(g=>g.reduce((m,i)=>m | (values[i] ? 1 << (values[i]-1) : 0),0));
 const full=(1<<n)-1;
 let solutions=0,nodes=0,aborted=false;
 function search() {
  if (++nodes>2500) { aborted=true; return; }
  let selected=-1,available=0,min=n+1;
  for (let i=0;i<values.length;i++) {
   if (values[i]) continue;
   let used=0; for (const g of membership[i]) used |= masks[g];
   const candidates=full & ~used;
   let count=0; for(let bits=candidates;bits;bits &= bits-1) count++;
   if(count<min){ min=count;selected=i;available=candidates;if(count<=1)break; }
  }
  if(selected===-1){solutions++;return;}
  while(available && solutions<2 && !aborted) {
   const bit=available & -available;available^=bit; values[selected]=Math.log2(bit)+1;
   for (const g of membership[selected]) masks[g] |= bit;
   search();
   for (const g of membership[selected]) masks[g] ^= bit;
   values[selected]=0;
  }
 }
 search(); return !aborted && solutions===1;
}

function generateKillerCages(n: number, solution: number[]): Cage[] {
    const cages: Cage[] = [];
    const assigned = new Set<number>();
    const dirs = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    for (let start = 0; start < n * n; start++) {
        if (assigned.has(start)) continue;
        const cage = [start];
        assigned.add(start);
        const maxSz = 2 + Math.floor(Math.random() * 3);
        while (cage.length < maxSz) {
            const cell = cage[Math.floor(Math.random() * cage.length)];
            const r = Math.floor(cell / n), c = cell % n;
            const nb = dirs
                .map(([dr, dc]) => ({ idx: (r + dr) * n + (c + dc), nr: r + dr, nc: c + dc }))
                .filter((o) => o.nr >= 0 && o.nr < n && o.nc >= 0 && o.nc < n && !assigned.has(o.idx) && !cage.some(i => solution[i] === solution[o.idx]));
            if (!nb.length) break;
            const pick = nb[Math.floor(Math.random() * nb.length)];
            cage.push(pick.idx);
            assigned.add(pick.idx);
        }
        cages.push({ cells: cage, sum: cage.reduce((acc, i) => acc + solution[i], 0) });
    }
    return cages;
}

function getWindokuCells(n: number): Set<number> {
    const cells = new Set<number>();
    if (n === 9) {
        const blocks = [[1, 3, 1, 3], [1, 3, 5, 7], [5, 7, 1, 3], [5, 7, 5, 7]];
        for (const [r1, r2, c1, c2] of blocks) for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) cells.add(r * n + c);
    } else if (n === 16) {
        const blocks = [[1, 4, 1, 4], [1, 4, 6, 9], [6, 9, 1, 4], [6, 9, 6, 9], [1, 4, 11, 14], [6, 9, 11, 14], [11, 14, 1, 4], [11, 14, 6, 9], [11, 14, 11, 14]];
        for (const [r1, r2, c1, c2] of blocks) for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) if (r < n && c < n) cells.add(r * n + c);
    }
    return cells;
}

function getDiagonalCells(n: number): Set<number> {
    const cells = new Set<number>();
    for (let i = 0; i < n; i++) {
        cells.add(i * n + i);
        cells.add(i * n + (n - 1 - i));
    }
    return cells;
}

function freshState(category: Category): GameState {
    const cfg = CATEGORY_CONFIG[category];
    const gridSize = cfg.defaultGrid;
    const diff: Diff = 'medium';
    const N = parseGridSize(gridSize);
    const { bw, bh } = BOX[N];
    return {
        hasPlayed: false, puzzleId: 0, category, gridSize, diff, N, BW: bw, BH: bh, CH: getCharset(category, N),
        sol: [], given: [], val: [], notes: [],
        sel: 0,
        mistakes: 0, hints: 3, noteMode: false, done: false, t: 0,
        undoStack: [], redoStack: [],
        samuraiData: null, killerCages: null
    };
}

// Coordinates are shared across grids, so overlapping cells always agree.
const SAM_OFFSETS = [[0,0], [0,12], [12,0], [12,12], [6,6]];
function samuraiKey(gi: number, i: number) {
 const [r,c] = SAM_OFFSETS[gi]; return `${r + Math.floor(i / 9)},${c + i % 9}`;
}
function makeSamurai(diff: Diff): GridData[] {
 const grids = Array.from({ length: 5 }, () => makePuzzle(9, 3, 3, diff));
 const center = new Map(range(81).map(i => [samuraiKey(4,i), i]));
 for (let gi=0; gi<4; gi++) {
  const mapping = new Map<number, number>();
  for (let i=0; i<81; i++) {
   const ci = center.get(samuraiKey(gi,i));
   if (ci !== undefined) mapping.set(grids[gi].sol[i], grids[4].sol[ci]);
  }
  grids[gi].sol = grids[gi].sol.map(v => mapping.get(v)!);
  grids[gi].val = grids[gi].sol.map((v,i) => grids[gi].given[i] ? v : 0);
  for (let i=0; i<81; i++) {
   const ci = center.get(samuraiKey(gi,i));
   if (ci !== undefined) { grids[gi].given[i] = grids[4].given[ci]; grids[gi].val[i] = grids[4].val[ci]; }
  }
 }
 return grids;
}
function synchronizeSamurai(s: GameState): GameState {
 if (!s.samuraiData) return s;
 const { activeG, activeI } = s.samuraiData;
 const source = new Map(range(81).map(i => [samuraiKey(activeG,i),i]));
 const original = s.samuraiData.grids[activeG];
 const grids = s.samuraiData.grids.map((g,gi) => {
  if (gi === activeG) return g;
  const val = [...g.val], notes = g.notes.map(n => [...n]);
  for (let i=0;i<81;i++) {
   const other = source.get(samuraiKey(gi,i));
   if (other !== undefined) { val[i] = original.val[other]; notes[i] = [...original.notes[other]]; }
  }
  return {...g, val, notes};
 });
 return {...s, samuraiData: {grids, activeG, activeI}, done: grids.every(g => g.val.every((v,i) => v === g.sol[i]))};
}
function extraGroups(category: Category, n: number): number[][] {
 if (category === 'diagonal') return [range(n).map(i=>i*n+i),range(n).map(i=>i*n+n-1-i)];
 if (category === 'windoku') {
  const size = n===9 ? 3 : 4, offsets = n===9 ? [1,5] : [1,6,11];
  return offsets.flatMap(r => offsets.map(c => range(size).flatMap(dr=>range(size).map(dc=>(r+dr)*n+c+dc))));
 }
 return [];
}
function generatePuzzle(s: GameState): GameState {
    const { category, gridSize, diff } = s;
    const N = parseGridSize(gridSize);
    const { bw: BW, bh: BH } = BOX[N];
    s = { ...s, N, BW, BH, CH: getCharset(category, N) };
    const next: Partial<GameState> = {
        hasPlayed: false, puzzleId: s.puzzleId + 1,
        mistakes: 0, hints: 3, noteMode: false, done: false, t: 0,
        undoStack: [], redoStack: [], samuraiData: null, killerCages: null
    };
    if (category === 'samurai') {
        const grids = makeSamurai(diff);
        let activeG = 0, activeI = 0;
        for (let gi = 0; gi < 5; gi++) {
            const idx = grids[gi].val.findIndex((v) => !v);
            if (idx >= 0) { activeG = gi; activeI = idx; break; }
        }
        next.samuraiData = { grids, activeG, activeI };
    } else {
        const p = makePuzzle(N, BW, BH, diff, category);
        let sel = p.val.findIndex((v) => !v);
        if (sel < 0) sel = 0;
        let killerCages: Cage[] | null = null;
        if (category === 'killer') killerCages = generateKillerCages(N, p.sol);
        next.sol = p.sol;
        next.given = p.given;
        next.val = p.val;
        next.notes = p.notes;
        next.sel = sel;
        next.killerCages = killerCages;
    }
    return { ...s, ...next };
}

function clearPeerNotes(s: GameState, i: number, ch: string, notes: string[][]): string[][] {
    const { N, BW, BH, category } = s;
    const r = Math.floor(i / N), c = i % N;
    const peers = new Set<number>();
    for (let k = 0; k < N; k++) { peers.add(r * N + k); peers.add(k * N + c); }
    const br = Math.floor(r / BH) * BH, bc = Math.floor(c / BW) * BW;
    for (let rr = br; rr < br + BH; rr++) for (let cc = bc; cc < bc + BW; cc++) peers.add(rr * N + cc);
    extraGroups(category,N).filter(g=>g.includes(i)).forEach(g=>g.forEach(x=>peers.add(x)));
    const pos = s.CH.indexOf(ch);
    for (const p of peers) notes[p][pos] = '';
    return notes;
}

function placeAction(s: GameState, v: number): GameState {
    if (s.done) return s;
    if (s.category === 'samurai') return placeSamurai(s, v);
    if (s.given[s.sel]) return s;

    const i = s.sel;
    const ch = s.CH[v - 1];
    const undoStack = [...s.undoStack, { i, v: s.val[i], n: [...s.notes[i]] }];
    const val = [...s.val];
    let notes = s.notes.map((row) => [...row]);
    let mistakes = s.mistakes;

    if (s.noteMode) {
        if (val[i]) val[i] = 0;
        const pos = v - 1;
        if (notes[i][pos] === ch) notes[i][pos] = '';
        else notes[i][pos] = ch;
    } else {
        val[i] = val[i] === v ? 0 : v;
        notes[i] = Array(s.N).fill('');
        if (val[i] && val[i] !== s.sol[i]) {
            mistakes += 1;
        } else if (val[i]) {
            notes = clearPeerNotes(s, i, ch, notes);
        }
    }
    const ns = { ...s, hasPlayed: true, val, notes, undoStack, redoStack: [], mistakes };
    if (!s.noteMode && val.every((x, k) => x === s.sol[k])) ns.done = true;
    return ns;
}

function placeSamuraiCore(s: GameState, v: number): GameState {
    if (s.done || !s.samuraiData) return s;
    const gi = s.samuraiData.activeG, si = s.samuraiData.activeI;
    const gd = s.samuraiData.grids[gi];
    if (gd.given[si]) return s;

    const grids = s.samuraiData.grids.map((g, idx) => idx === gi ? { ...g, val: [...g.val], notes: g.notes.map((row) => [...row]) } : g);
    const g = grids[gi];
    const undoStack = [...s.undoStack, { mode: 'samurai', g: gi, i: si, v: g.val[si], n: [...g.notes[si]] }];
    let mistakes = s.mistakes;
    const ch = s.CH[v - 1];

    if (s.noteMode) {
        if (g.val[si]) g.val[si] = 0;
        const pos = v - 1;
        if (g.notes[si][pos] === ch) g.notes[si][pos] = '';
        else g.notes[si][pos] = ch;
    } else {
        g.val[si] = g.val[si] === v ? 0 : v;
        g.notes[si] = Array(9).fill('');
        if (g.val[si] && g.val[si] !== g.sol[si]) {
            mistakes += 1;
        } else if (g.val[si]) {
            const r = Math.floor(si / 9), c = si % 9;
            const peers = new Set<number>();
            for (let k = 0; k < 9; k++) { peers.add(r * 9 + k); peers.add(k * 9 + c); }
            const br = Math.floor(r / 3) * 3, bc = Math.floor(c / 3) * 3;
            for (let rr = br; rr < br + 3; rr++) for (let cc = bc; cc < bc + 3; cc++) peers.add(rr * 9 + cc);
            for (const p of peers) {
                const cn = [...g.notes[p]];
                const pos = cn.indexOf(ch);
                if (pos >= 0) cn[pos] = '';
                g.notes[p] = cn;
            }
        }
    }
    const ns = { ...s, hasPlayed: true, samuraiData: { grids, activeG: gi, activeI: si }, undoStack, redoStack: [], mistakes };
    if (!s.noteMode && grids.every((gd2) => gd2.val.every((x, k) => x === gd2.sol[k]))) ns.done = true;
    return ns;
}

function eraseAction(s: GameState): GameState {
    if (s.done) return s;
    if (s.category === 'samurai') return eraseSamurai(s);
    if (s.given[s.sel] || (!s.val[s.sel] && !s.notes[s.sel].some(Boolean))) return s;
    const i = s.sel;
    const undoStack = [...s.undoStack, { i, v: s.val[i], n: [...s.notes[i]] }];
    const val = [...s.val];
    const notes = s.notes.map((row) => [...row]);
    val[i] = 0;
    notes[i] = Array(s.N).fill('');
    return { ...s, val, notes, undoStack, redoStack: [] };
}

function eraseSamuraiCore(s: GameState): GameState {
    if (s.done || !s.samuraiData) return s;
    const gi = s.samuraiData.activeG, si = s.samuraiData.activeI;
    const gd = s.samuraiData.grids[gi];
    if (gd.given[si] || (!gd.val[si] && !gd.notes[si].some(Boolean))) return s;
    const grids = s.samuraiData.grids.map((g) => ({ ...g, val: [...g.val], notes: g.notes.map((row) => [...row]) }));
    const d = grids[gi];
    const undoStack = [...s.undoStack, { mode: 'samurai', g: gi, i: si, v: d.val[si], n: [...d.notes[si]] }];
    d.val[si] = 0;
    d.notes[si] = Array(9).fill('');
    return { ...s, samuraiData: { grids, activeG: gi, activeI: si }, undoStack, redoStack: [] };
}

function hintAction(s: GameState): GameState {
    if (s.done || s.hints <= 0) return s;
    if (s.category === 'samurai') return hintSamurai(s);
    let i = s.sel;
    if (s.given[i] || s.val[i] === s.sol[i]) {
        i = s.val.findIndex((v, k) => v !== s.sol[k]);
        if (i < 0) return s;
    }
    const undoStack = [...s.undoStack, { i, v: s.val[i], n: [...s.notes[i]] }];
    const val = [...s.val];
    const notes = s.notes.map((row) => [...row]);
    val[i] = s.sol[i];
    notes[i] = Array(s.N).fill('');
    const ns = { ...s, hasPlayed: true, val, notes, sel: i, hints: s.hints - 1, undoStack, redoStack: [] };
    if (val.every((x, k) => x === s.sol[k])) ns.done = true;
    return ns;
}

function hintSamuraiCore(s: GameState): GameState {
    if (!s.samuraiData) return s;
    for (let gi = 0; gi < 5; gi++) {
        const gd = s.samuraiData.grids[gi];
        const i = gd.val.findIndex((v, k) => v !== gd.sol[k]);
        if (i >= 0) {
            const grids = s.samuraiData.grids.map((g) => ({ ...g, val: [...g.val], notes: g.notes.map((row) => [...row]) }));
            const d = grids[gi];
            const undoStack = [...s.undoStack, { mode: 'samurai', g: gi, i, v: d.val[i], n: [...d.notes[i]] }];
            d.val[i] = d.sol[i];
            d.notes[i] = Array(9).fill('');
            const ns = { ...s, hasPlayed: true, samuraiData: { grids, activeG: gi, activeI: i }, hints: s.hints - 1, undoStack, redoStack: [] };
            if (grids.every((g2) => g2.val.every((x, k) => x === g2.sol[k]))) ns.done = true;
            return ns;
        }
    }
    return s;
}

function undoActionCore(s: GameState): GameState {
    const snap = s.undoStack[s.undoStack.length - 1];
    if (!snap) return s;
    const undoStack = s.undoStack.slice(0, -1);
    if ('mode' in snap && snap.mode === 'samurai') {
        const { g: gi, i: si } = snap;
        const grids = s.samuraiData!.grids.map((g) => ({ ...g, val: [...g.val], notes: g.notes.map((row) => [...row]) }));
        const d = grids[gi];
        const redoStack = [...s.redoStack, { mode: 'samurai', g: gi, i: si, v: d.val[si], n: [...d.notes[si]] }];
        d.val[si] = snap.v;
        d.notes[si] = snap.n;
        return { ...s, samuraiData: { grids, activeG: gi, activeI: si }, undoStack, redoStack };
    }
    const { i } = snap;
    const val = [...s.val];
    const notes = s.notes.map((row) => [...row]);
    const redoStack = [...s.redoStack, { i, v: val[i], n: [...notes[i]] }];
    val[i] = snap.v;
    notes[i] = snap.n;
    return { ...s, val, notes, sel: i, undoStack, redoStack };
}

function redoActionCore(s: GameState): GameState {
    const snap = s.redoStack[s.redoStack.length - 1];
    if (!snap) return s;
    const redoStack = s.redoStack.slice(0, -1);
    if ('mode' in snap && snap.mode === 'samurai') {
        const { g: gi, i: si } = snap;
        const grids = s.samuraiData!.grids.map((g) => ({ ...g, val: [...g.val], notes: g.notes.map((row) => [...row]) }));
        const d = grids[gi];
        const undoStack = [...s.undoStack, { mode: 'samurai', g: gi, i: si, v: d.val[si], n: [...d.notes[si]] }];
        d.val[si] = snap.v;
        d.notes[si] = snap.n;
        return { ...s, samuraiData: { grids, activeG: gi, activeI: si }, undoStack, redoStack };
    }
    const { i } = snap;
    const val = [...s.val];
    const notes = s.notes.map((row) => [...row]);
    const undoStack = [...s.undoStack, { i, v: val[i], n: [...notes[i]] }];
    val[i] = snap.v;
    notes[i] = snap.n;
    return { ...s, val, notes, sel: i, undoStack, redoStack };
}


function placeSamurai(s: GameState, v: number): GameState { return synchronizeSamurai(placeSamuraiCore(s,v)); }
function eraseSamurai(s: GameState): GameState { return synchronizeSamurai(eraseSamuraiCore(s)); }
function hintSamurai(s: GameState): GameState { return synchronizeSamurai(hintSamuraiCore(s)); }
function undoAction(s: GameState): GameState { return synchronizeSamurai(undoActionCore(s)); }
function redoAction(s: GameState): GameState { return synchronizeSamurai(redoActionCore(s)); }

function fmtTime(t: number): string {
    return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
}

export default function Hero({ category: routeCategory }: { category: Category }) {
    const [st, setSt] = useState<GameState>(() => freshState(routeCategory));
    const [ready, setReady] = useState(false);
    const { setGameStarted, confirmDiscard, confirmationOpen } = useGameGuard();
    useEffect(() => { setGameStarted(st.hasPlayed && !st.done); }, [st.hasPlayed, st.done, setGameStarted]);
    useEffect(() => () => setGameStarted(false), [setGameStarted]);
    const shuffle = usePuzzleShuffle(`${st.category}-${st.puzzleId}`, st.CH, st.N);
    const { skip: skipShuffle } = shuffle;
    const stRef = useRef(st);
    useEffect(() => { stRef.current = st; }, [st]);

    const [boardStyle, setBoardStyle] = useState<BoardStyle>('classic');
    const [settingsOpen, setSettingsOpen] = useState(false);
    useEffect(() => {
        const openSettings = () => setSettingsOpen(true);
        window.addEventListener('sudokuzz:open-settings', openSettings);
        return () => window.removeEventListener('sudokuzz:open-settings', openSettings);
    }, []);

    const boardRef = useRef<HTMLDivElement>(null);
    const boardShellRef = useRef<HTMLDivElement>(null);
    const padWrapRef = useRef<HTMLDivElement>(null);
    const padRef = useRef<HTMLDivElement>(null);

    // Resync when route category changes (separate pages)
    useEffect(() => {
        const frame = requestAnimationFrame(() => {
            const initial = freshState(routeCategory);
            if (window.matchMedia('(max-width: 720px)').matches && routeCategory !== 'samurai' && CATEGORY_CONFIG[routeCategory].grids.some((size) => size === '16x16')) {
                initial.gridSize = '16x16';
            }
            setSt(generatePuzzle(initial));
            setReady(true);
        });
        return () => cancelAnimationFrame(frame);
    }, [routeCategory]);

    useEffect(() => {
        try {
            const saved = localStorage.getItem('sudoku-board');
            if (['classic', 'rounded', 'minimal', 'bold', 'paper'].includes(saved || '')) {
                const frame = requestAnimationFrame(() => setBoardStyle(saved as BoardStyle));
                return () => cancelAnimationFrame(frame);
            }
        } catch {}
    }, []);

    // Timer
    useEffect(() => {
        if (!ready || st.done || shuffle.active || confirmationOpen) return;
        const id = setInterval(() => setSt((s) => ({ ...s, t: s.t + 1 })), 1000);
        return () => clearInterval(id);
    }, [st.done, ready, shuffle.active, confirmationOpen]);

    // Keyboard
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (confirmationOpen) return;
            if (settingsOpen) { if (e.key === 'Escape') setSettingsOpen(false); return; }
            const s = stRef.current;
            const target = e.target as HTMLElement;
            if (target.closest('a, input, select, textarea') && !['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
            const k = e.key.toLowerCase();
            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Backspace', 'Delete'].includes(e.key) || s.CH.includes(e.key.toUpperCase()) || ['n', 'h'].includes(k)) skipShuffle();
            if (s.category === 'samurai') {
                if (!s.samuraiData) return;
                const si = s.samuraiData.activeI;
                const r = Math.floor(si / 9), c = si % 9;
                if (e.key === 'ArrowUp') { setSt((st2) => { const d = st2.samuraiData!; return { ...st2, samuraiData: { ...d, activeI: ((r - 1 + 9) % 9) * 9 + c } }; }); e.preventDefault(); return; }
                if (e.key === 'ArrowDown') { setSt((st2) => { const d = st2.samuraiData!; return { ...st2, samuraiData: { ...d, activeI: ((r + 1) % 9) * 9 + c } }; }); e.preventDefault(); return; }
                if (e.key === 'ArrowLeft') { setSt((st2) => { const d = st2.samuraiData!; return { ...st2, samuraiData: { ...d, activeI: r * 9 + ((c - 1 + 9) % 9) } }; }); e.preventDefault(); return; }
                if (e.key === 'ArrowRight') { setSt((st2) => { const d = st2.samuraiData!; return { ...st2, samuraiData: { ...d, activeI: r * 9 + ((c + 1) % 9) } }; }); e.preventDefault(); return; }
                if (e.key === 'Backspace' || e.key === 'Delete') { setSt(eraseSamurai); e.preventDefault(); return; }
                if ((e.ctrlKey || e.metaKey) && k === 'z' && !e.shiftKey) { setSt(undoAction); e.preventDefault(); return; }
                if ((e.ctrlKey || e.metaKey) && (k === 'y' || (k === 'z' && e.shiftKey))) { setSt(redoAction); e.preventDefault(); return; }
                if (k === 'n' && !s.CH.includes('N')) { setSettingsOpen(false); setSt((st2) => ({ ...st2, noteMode: !st2.noteMode })); return; }
                if (k === 'h' && !s.CH.includes('H')) { setSt(hintAction); return; }
                if (k === 'tab') { setSt((st2) => { const d = st2.samuraiData!; return { ...st2, samuraiData: { ...d, activeG: (d.activeG + 1) % 5 } }; }); e.preventDefault(); return; }
                const v = s.CH.indexOf(e.key.toUpperCase()) + 1;
                if (v > 0 && v <= 9) setSt((st2) => placeSamurai(st2, v));
                return;
            }
            const r = Math.floor(s.sel / s.N), c = s.sel % s.N;
            if (e.key === 'ArrowUp') { setSt((st2) => ({ ...st2, sel: ((r - 1 + s.N) % s.N) * s.N + c })); e.preventDefault(); return; }
            if (e.key === 'ArrowDown') { setSt((st2) => ({ ...st2, sel: ((r + 1) % s.N) * s.N + c })); e.preventDefault(); return; }
            if (e.key === 'ArrowLeft') { setSt((st2) => ({ ...st2, sel: r * s.N + ((c - 1 + s.N) % s.N) })); e.preventDefault(); return; }
            if (e.key === 'ArrowRight') { setSt((st2) => ({ ...st2, sel: r * s.N + ((c + 1) % s.N) })); e.preventDefault(); return; }
            if (e.key === 'Backspace' || e.key === 'Delete') { setSt(eraseAction); e.preventDefault(); return; }
            if ((e.ctrlKey || e.metaKey) && k === 'z' && !e.shiftKey) { setSt(undoAction); e.preventDefault(); return; }
            if ((e.ctrlKey || e.metaKey) && (k === 'y' || (k === 'z' && e.shiftKey))) { setSt(redoAction); e.preventDefault(); return; }
            if (k === 'n' && !s.CH.includes('N')) { setSt((st2) => ({ ...st2, noteMode: !st2.noteMode })); return; }
            if (k === 'h' && !s.CH.includes('H')) { setSt(hintAction); return; }
            const v = s.CH.indexOf(e.key.toUpperCase()) + 1;
            if (v > 0 && v <= s.N) setSt((st2) => placeAction(st2, v));
        };
        document.addEventListener('keydown', handler);
        return () => document.removeEventListener('keydown', handler);
    }, [settingsOpen, skipShuffle, confirmationOpen]);

    // Board font-size fit
    useEffect(() => {
        const shell = boardShellRef.current;
        if (!shell) return;
        const ro = new ResizeObserver(() => {
            if (st.category === 'samurai') {
                document.querySelectorAll('.samurai-grid').forEach((el) => {
                    const g = el as HTMLDivElement;
                    g.style.fontSize = g.clientWidth / 9 + 'px';
                });
            } else if (boardRef.current) {
                boardRef.current.style.fontSize = shell.clientWidth / st.N + 'px';
            }
        });
        ro.observe(shell);
        return () => ro.disconnect();
    }, [st.category, st.N, ready]);

    // Keypad fit
    useEffect(() => {
        const wrap = padWrapRef.current;
        const pad = padRef.current;
        if (!wrap || !pad) return;
        const fit = () => {
            const W = wrap.clientWidth, H = wrap.clientHeight, gap = 6;
            if (!W || !H) return;
            const count = st.category === 'samurai' ? 9 : st.N;
            let best = { s: 0, cols: 1 };
            for (let cols = 1; cols <= count; cols++) {
                const rows = Math.ceil(count / cols);
                const siz = Math.min((W - gap * (cols - 1)) / cols, (H - gap * (rows - 1)) / rows);
                if (siz > best.s) best = { s: siz, cols };
            }
            const s = Math.max(24, Math.floor(Math.min(best.s, 60)));
            pad.style.gridTemplateColumns = `repeat(${best.cols}, ${s}px)`;
            pad.style.setProperty('--ks', s + 'px');
        };
        fit();
        const ro = new ResizeObserver(fit);
        ro.observe(wrap);
        return () => ro.disconnect();
    }, [st.category, st.N, ready]);

    /* ---------- actions ---------- */
    const newGame = useCallback(() => confirmDiscard(() => setSt((s) => generatePuzzle(s))), [confirmDiscard]);
    const selectCell = (i: number) => setSt((s) => ({ ...s, sel: i }));
    const place = (v: number) => setSt((s) => placeAction(s, v));
    const erase = () => setSt(eraseAction);
    const hint = () => setSt(hintAction);
    const undo = () => setSt(undoAction);
    const redo = () => setSt(redoAction);
    const toggleNotes = () => setSt((s) => ({ ...s, noteMode: !s.noteMode }));
    const setGridSize = (g: GridSize) => {
        if (g === st.gridSize) return;
        confirmDiscard(() => setSt((s) => generatePuzzle({ ...s, gridSize: g })));
    };
    const setDiff = (d: Diff) => {
        if (d === st.diff) return;
        confirmDiscard(() => setSt((s) => generatePuzzle({ ...s, diff: d })));
    };

    if (!ready) return <div className="app loading-game" aria-live="polite">Preparing your puzzle…</div>;

    const cfg = CATEGORY_CONFIG[st.category];
    const isSam = st.category === 'samurai';
    const count = isSam ? 9 : st.N;
    const diagSet = st.category === 'diagonal' ? getDiagonalCells(st.N) : new Set<number>();
    const windSet = st.category === 'windoku' ? getWindokuCells(st.N) : new Set<number>();
    const modeLbl = `${gridDisplayLabel(st.gridSize)} · ${st.diff.charAt(0).toUpperCase() + st.diff.slice(1)} · ${cfg.name}`;
    const padLbl = st.category === 'alphabet' ? 'Alphabet' : isSam ? 'Numbers' : cfg.name;

    const emptyLeft = isSam
        ? st.samuraiData!.grids.reduce((acc, gd) => acc + gd.val.filter((v) => !v).length, 0)
        : st.val.filter((v) => !v).length;

    /* ---------- board rendering ---------- */
    const renderStandardBoard = () => {
        const { N, BW, BH, val, given, notes, sel, sol, CH } = st;
        const cageLookup: Record<number, number> = {};
        if (st.category === 'killer' && st.killerCages) {
            st.killerCages.forEach((cage, ci) => cage.cells.forEach((idx) => { cageLookup[idx] = ci; }));
        }
        const sr = Math.floor(sel / N), sc = sel % N, sv = val[sel];
        return range(N * N).map((i) => {
            const r = Math.floor(i / N), c = i % N;
            let cls = 'cell';
            if ((c + 1) % BW === 0 && c !== N - 1) cls += ' br';
            if ((r + 1) % BH === 0 && r !== N - 1) cls += ' bb';
            if (c === N - 1) cls += ' lastcol';
            if (r === N - 1) cls += ' lastrow';
            if (diagSet.has(i)) cls += ' diag-hl';
            if (windSet.has(i)) cls += ' windoku-hl';
            if (st.category === 'killer' && cageLookup[i] !== undefined) {
                const cage = st.killerCages![cageLookup[i]];
                const cSet = new Set(cage.cells);
                const rr = r, cc = c;
                if (!cSet.has((rr - 1) * N + cc)) cls += ' killer-cage-top';
                if (!cSet.has((rr + 1) * N + cc)) cls += ' killer-cage-bottom';
                if (!cSet.has(rr * N + (cc - 1))) cls += ' killer-cage-left';
                if (!cSet.has(rr * N + (cc + 1))) cls += ' killer-cage-right';
            }
            const sameBox = Math.floor(r / BH) === Math.floor(sr / BH) && Math.floor(c / BW) === Math.floor(sc / BW);
            let peer = r === sr || c === sc || sameBox;
            if (extraGroups(st.category,N).some(g=>g.includes(sel)&&g.includes(i))) peer=true;
            const same = !!sv && val[i] === sv;
            const wrong = !!val[i] && !given[i] && val[i] !== sol[i];
            let killerSum;
            if (st.category === 'killer' && cageLookup[i] !== undefined) {
                const cage = st.killerCages![cageLookup[i]];
                const sorted = [...cage.cells].sort((a, b) => {
                    const ra = Math.floor(a / N), ca = a % N, rb = Math.floor(b / N), cb = b % N;
                    return ra !== rb ? ra - rb : ca - cb;
                });
                if (sorted[0] === i) killerSum = cage.sum;
            }
            return (
                <Cell key={i} i={i} cls={cls} given={given[i]} wrong={wrong} sel={i === sel} peer={peer} same={same}
                    v={val[i]} valChar={val[i] ? CH[val[i] - 1] : ''} notes={notes[i]} killerSum={killerSum} shuffleGlyph={shuffle.glyph(i)}
                    onClick={() => selectCell(i)} />
            );
        });
    };

    const renderSamuraiBoard = () => {
        if (!st.samuraiData) return null;
        const positions = [
            { top: '0%', left: '0%', w: '42.857142857%', h: '42.857142857%' },
            { top: '0%', left: '57.142857143%', w: '42.857142857%', h: '42.857142857%' },
            { top: '57.142857143%', left: '0%', w: '42.857142857%', h: '42.857142857%' },
            { top: '57.142857143%', left: '57.142857143%', w: '42.857142857%', h: '42.857142857%' },
            { top: '28.571428571%', left: '28.571428571%', w: '42.857142857%', h: '42.857142857%' }
        ];
        const { samuraiData, CH } = st;
        return (
            <div className="samurai-container">
                {samuraiData.grids.map((gd, gi) => {
                    const active = gi === samuraiData.activeG;
                    const si = samuraiData.activeI;
                    const sr = Math.floor(si / 9), sc = si % 9, sv = gd.val[si];
                    return (
                        <div key={gi} className="samurai-grid" style={{ '--nb': 3, top: positions[gi].top, left: positions[gi].left, width: positions[gi].w, height: positions[gi].h, zIndex: gi === 4 ? 2 : 1 } as React.CSSProperties}>
                            {range(81).map((i) => {
                                const r = Math.floor(i / 9), c = i % 9;
                                let cls = 'cell';
                                if ((c + 1) % 3 === 0 && c !== 8) cls += ' br';
                                if ((r + 1) % 3 === 0 && r !== 8) cls += ' bb';
                                if (c === 8) cls += ' lastcol';
                                if (r === 8) cls += ' lastrow';
                                let peer = false, same = false, selCell = false;
                                if (active) {
                                    const sameBox = Math.floor(r / 3) === Math.floor(sr / 3) && Math.floor(c / 3) === Math.floor(sc / 3);
                                    peer = r === sr || c === sc || sameBox;
                                    same = !!sv && gd.val[i] === sv;
                                    selCell = i === si;
                                }
                                const shuffleGlyph = shuffle.glyph(i, gi);
                                const wrong = !!gd.val[i] && !gd.given[i] && gd.val[i] !== gd.sol[i];
                                if (peer) cls += ' peer';
                                if (same) cls += ' same';
                                if (selCell) cls += ' sel';
                                if (wrong) cls += ' wrong';
                                return (
                                    <div
                                        key={i}
                                        className={`${cls}${gd.given[i] ? ' given' : ''}`}
                                        onClick={() => setSt((st2) => ({ ...st2, samuraiData: { ...st2.samuraiData!, activeG: gi, activeI: i } }))}
                                    >
                                        <div className="notes" style={{ display: (!gd.val[i] && gd.notes[i].some(Boolean)) ? 'grid' : 'none' }}>
                                            {range(9).map((k) => <span key={k}>{gd.notes[i][k] || ''}</span>)}
                                        </div>
                                        {shuffleGlyph && <span className="puzzle-shuffle-glyph" aria-hidden="true" style={{ opacity: shuffleGlyph.opacity }}>{shuffleGlyph.character}</span>}
                                        <span className={`val${gd.given[i] ? ' given' : ''}`}>{gd.val[i] ? CH[gd.val[i] - 1] : ''}</span>
                                    </div>
                                );
                            })}
                        </div>
                    );
                })}
            </div>
        );
    };

    /* ---------- render ---------- */
    return (
        <div className="app">
            <div className="mobile-selectors" aria-label="Puzzle options">
                <label className="mobile-select">
                    <span aria-hidden="true">▱</span>
                    <select aria-label="Category" value={st.category} onChange={(e) => { const next = e.target.value as Category; const link = document.querySelector<HTMLAnchorElement>(`.nav-cat[href="/${next}"]`); if (link) link.click(); else window.location.href = next === 'classic' ? '/' : `/${next}`; }}>
                        {(['classic', 'killer', 'diagonal', 'alphabet', 'windoku', 'samurai'] as Category[]).map((item) => <option key={item} value={item}>{CATEGORY_CONFIG[item].name}</option>)}
                    </select>
                </label>
                <label className="mobile-select">
                    <span aria-hidden="true">▮</span>
                    <select aria-label="Difficulty" value={st.diff} onChange={(e) => setDiff(e.target.value as Diff)}>
                        {DIFFICULTIES.map((item) => <option key={item} value={item}>{item.charAt(0).toUpperCase() + item.slice(1)}</option>)}
                    </select>
                </label>
                <label className="mobile-select">
                    <span aria-hidden="true">▦</span>
                    <select aria-label="Grid size" value={st.gridSize} onChange={(e) => setGridSize(e.target.value as GridSize)}>
                        {cfg.grids.map((item) => <option key={item} value={item}>{gridDisplayLabel(item)}</option>)}
                    </select>
                </label>
            </div>
            {/* Left sidebar */}
            <div className="lbar">
                <div className="lcard">
                    <div className="tile"><b>{fmtTime(st.t)}</b><span>Time</span></div>
                    <div className={`tile${st.mistakes > 0 ? ' warn' : ''}`} id="mistTile"><b id="mist">{st.mistakes}/5</b><span>Mistakes</span></div>
                    <div className="tile"><b id="left">{emptyLeft}</b><span>Empty</span></div>
                    <div className="lgroup">
                        <div className="sep"></div>
                        <div className="row2">
                            <button className="lbtn" id="undoBtn" title="Undo (Ctrl+Z)" disabled={st.undoStack.length === 0} onClick={undo}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7v6h6" /><path d="M21 17a9 9 0 0 0-15-6.7L3 13" /></svg>Undo
                            </button>
                            <button className="lbtn" id="redoBtn" title="Redo (Ctrl+Y)" disabled={st.redoStack.length === 0} onClick={redo}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 7v6h-6" /><path d="M3 17a9 9 0 0 1 15-6.7L21 13" /></svg>Redo
                            </button>
                        </div>
                        <button className="lbtn" id="eraseBtn" title="Erase (Del)" onClick={erase}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 16 14 6a2 2 0 0 1 3 0l4 4a2 2 0 0 1 0 3l-7 7H8z" /><path d="M6 20h14" /></svg>Erase
                        </button>
                        <button className={`lbtn${st.noteMode ? ' on' : ''}`} id="noteBtn" title="Notes (N)" onClick={toggleNotes}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" /></svg>Notes
                            <em className="badge" style={{ display: st.noteMode ? 'block' : 'none' }}>ON</em>
                        </button>
                        <button className="lbtn" id="hintBtn" title="Hint (H)" onClick={hint} disabled={st.hints <= 0 || st.done}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6" /><path d="M10 22h4" /><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" /></svg>Hint
                            <em className="badge">{st.hints}</em>
                        </button>
                        <button className="lbtn" id="settingsBtn" title="Settings" onClick={() => setSettingsOpen(true)}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>Settings
                        </button>
                    </div>
                </div>
            </div>

            {/* Board (hero gameplay) */}
            <div className="mid">
                <div className={`board-shell board-${boardStyle}${shuffle.active ? ' is-shuffling' : ''}`} ref={boardShellRef} aria-busy={shuffle.active} aria-label="Sudoku puzzle" onPointerDownCapture={shuffle.skip}>
                    {isSam ? (
                        <>
                            <div className="board" ref={boardRef} style={{ display: 'none' }} />
                            {renderSamuraiBoard()}
                        </>
                    ) : (
                        <div
                            id="board"
                            className="board"
                            ref={boardRef}
                            style={{ '--n': st.N, '--nb': st.BW } as React.CSSProperties}
                        >
                            {renderStandardBoard()}
                        </div>
                    )}
                    {st.done && (
                        <div className="win show">
                            <div>
                                <h2>Puzzle Solved!</h2>
                                <p id="winTxt">
                                    {isSam
                                        ? `Samurai 5-Grid · ${st.diff} · solved in ${fmtTime(st.t)} with ${st.mistakes} mistakes.`
                                        : `${gridDisplayLabel(st.gridSize)} · ${st.diff} · solved in ${fmtTime(st.t)} with ${st.mistakes} mistakes.`}
                                </p>
                                <button className="newgame" onClick={newGame} style={{ padding: '10px 26px' }}>Play Again</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Right sidebar */}
            <div className="rbar">
                <aside className="panel">
                    <div className="mode-label" id="modeLbl">{modeLbl}</div>
                    <section className="card">
                        <div className="lbl">Grid Size</div>
                        <div className="seg" id="sizeSeg">
                            {cfg.grids.map((g) => (
                                <button key={g} data-size={g} className={`seg-button${st.gridSize === g ? ' on' : ''}`} onClick={() => setGridSize(g)}>
                                    {gridDisplayLabel(g)}
                                </button>
                            ))}
                        </div>
                        <div className="lbl">Difficulty</div>
                        <div className="seg" id="diffSeg">
                            {DIFFICULTIES.map((d) => (
                                <button key={d} data-d={d} className={`seg-button${st.diff === d ? ' on' : ''}`} onClick={() => setDiff(d)}>
                                    {d.charAt(0).toUpperCase() + d.slice(1)}
                                </button>
                            ))}
                        </div>
                    </section>
                    <section className="card grow">
                        <div className="lbl" id="padLbl">{padLbl}</div>
                        <div className="padwrap" id="padWrap" ref={padWrapRef}>
                            <div className="pad" id="pad" ref={padRef}>
                                {range(count).map((v) => {
                                    const n = v + 1;
                                    const placed = isSam
                                        ? st.samuraiData!.grids.reduce((acc, gd) => acc + gd.val.filter((x, i) => x === n && x === gd.sol[i]).length, 0)
                                        : st.val.filter((x, idx) => x === n && x === st.sol[idx]).length;
                                    const total = isSam ? 45 : count;
                                    const done = placed >= total;
                                    return (
                                        <button key={n} className={`key${done ? ' done' : ''}`} data-v={n} onClick={() => place(n)}>
                                            {st.CH[n - 1]}<i>{total - placed > 0 ? total - placed : '✓'}</i>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </section>
                    <button className="newgame" onClick={newGame}>＋ New Game</button>
                    <p className="hintline"><kbd>↑↓←→</kbd> move · <kbd>1-9 / A-P</kbd> fill · <kbd>Del</kbd> erase · <kbd>N</kbd> notes · <kbd>H</kbd> hint</p>
                </aside>
                <div className="adwrap" id="adBox">
                    <span className="adtag">Advertisement</span>
                    <button className="adx" onClick={() => { document.getElementById('adBox')!.style.display = 'none'; }}>✕</button>
                    <a className="ad" href="#" onClick={(e) => e.preventDefault()}>
                        <div className="adimg">🧩</div>
                        <div className="adtxt">
                            <b>Go Premium — Play Ad Free</b>
                            <span>Unlimited hints, 16×16 packs &amp; daily challenges.</span>
                        </div>
                        <div className="adcta">Try Free</div>
                    </a>
                </div>
            </div>

            <SettingsModal
                open={settingsOpen}
                onClose={() => setSettingsOpen(false)}
                boardStyle={boardStyle}
                onBoardStyle={(style) => { setBoardStyle(style); try { localStorage.setItem('sudoku-board', style); } catch {} }}
            />
        </div>
    );
}
