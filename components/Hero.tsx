'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Cell from './Cell';
import { useGameGuard } from './GameGuard';
import { usePuzzleShuffle } from './usePuzzleShuffle';
import variantSolutions from '@/lib/variant-solutions.json';
import SettingsModal from './SettingsModal';
import LoadingBoard from './LoadingBoard';
import AdInterstitial, { type AdReason } from './AdInterstitial';
import { boardGridClasses, type BoardStyle } from './boardStyles';
import { FOCUS_RING, ACCENT_SURFACE, GRADIENT_TEXT } from './uiClasses';
import { useI18n } from './I18nProvider';
import { format } from '@/lib/i18n/format';
import { GAME_SNAPSHOT_EVENT, readGameSnapshot, writeGameSnapshot } from '@/lib/gameSnapshot';
import {
    trackGameStart,
    trackGameComplete,
    trackDifficultySelected,
    trackHintUsed,
    trackNewGame,
} from '@/lib/analytics';
import type { Dictionary } from '@/lib/i18n/types';

import { CATEGORIES, type Category } from '@/lib/i18n/config';
export type { Category };
export type GridSize = '4x4' | '6x6' | '9x9' | '12x12' | '16x16' | '5-grid';
export type Diff = 'easy' | 'medium' | 'hard' | 'expert';
export type { BoardStyle } from './boardStyles';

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

function gridDisplayLabel(gs: GridSize, t: Dictionary): string {
    if (gs === '5-grid') return t.game.fiveGrid;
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

function makePuzzle(n: number, bw: number, bh: number, d: Diff, variant: Category = 'classic', searchBudget?: number): { sol: number[]; given: boolean[]; val: number[]; notes: string[][] } {
    const template = (variantSolutions as Record<string, number[]>)[`${variant}-${n}`];
    const symbols = shuffle(range(n)).map(x => x + 1);
    const s = template ? template.map(v => symbols[v - 1]) : buildSolution(n, bw, bh);
    const total = n * n;
    const clues = Math.round(total * RATIO[d]);
    const g = Array(total).fill(true);
    let remaining = total;
    // Cache variant constraints across clue checks (and across the five
    // Samurai boards). Rebuilding row/column/box membership for every
    // tentative clue removal was the main source of category-switch stalls.
    const rules = getPuzzleRules(n, bw, bh, variant);
    const budget = searchBudget === undefined ? undefined : { remaining: searchBudget };
    // Remove a clue only when the puzzle still has exactly one solution.
    // A bounded search preserves responsiveness on larger boards.
    for (const i of shuffle(range(total))) {
        if (budget && budget.remaining <= 0) break;
        if (remaining <= clues) break;
        g[i] = false;
        if (uniqueSolution(s.map((v,k) => g[k] ? v : 0), rules, budget)) remaining--;
        else g[i] = true;
    }
    const v = g.map((isG, i) => (isG ? s[i] : 0));
    const nt = Array.from({ length: total }, () => Array(n).fill(''));
    return { sol: s, given: g, val: v, notes: nt };
}

type PuzzleRules = { size: number; groups: number[][]; membership: number[][]; full: number };
const puzzleRulesCache = new Map<string, PuzzleRules>();

function getPuzzleRules(n: number, bw: number, bh: number, category: Category): PuzzleRules {
 const key = `${category}-${n}-${bw}-${bh}`;
 const cached = puzzleRulesCache.get(key);
 if (cached) return cached;
 const groups: number[][] = [];
 for (let r=0;r<n;r++) groups.push(range(n).map(c=>r*n+c));
 for (let c=0;c<n;c++) groups.push(range(n).map(r=>r*n+c));
 for (let r=0;r<n;r+=bh) for (let c=0;c<n;c+=bw) groups.push(range(bh).flatMap(dr=>range(bw).map(dc=>(r+dr)*n+c+dc)));
 groups.push(...extraGroups(category,n));
 const membership = Array.from({ length: n * n }, () => [] as number[]);
 groups.forEach((group, groupIndex) => group.forEach(cell => membership[cell].push(groupIndex)));
 const rules = { size: n, groups, membership, full: (1 << n) - 1 };
 puzzleRulesCache.set(key, rules);
 return rules;
}

function uniqueSolution(values: number[], rules: PuzzleRules, budget?: { remaining: number }): boolean {
 const { size: n, groups, membership, full } = rules;
 const masks = groups.map(g=>g.reduce((m,i)=>m | (values[i] ? 1 << (values[i]-1) : 0),0));
 let solutions=0,nodes=0,aborted=false;
 function search() {
  if (++nodes>2500 || (budget && budget.remaining-- <= 0)) { aborted=true; return; }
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

/**
 * A snapshot is only restored when it still matches the route and has the
 * shape this build expects (guards against stale/foreign session data).
 */
function isRestorable(value: unknown, category: Category): value is GameState {
    if (!value || typeof value !== 'object') return false;
    const s = value as GameState;
    if (s.category !== category) return false;
    if (!Array.isArray(s.val) || !Array.isArray(s.sol) || !Array.isArray(s.given)) return false;
    if (s.category === 'samurai') return !!s.samuraiData && Array.isArray(s.samuraiData.grids) && s.samuraiData.grids.length === 5;
    return s.val.length > 0 && s.val.length === s.sol.length && s.val.length === s.given.length;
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
function makeSamurai(diff: Diff, searchBudget?: number): GridData[] {
 const perGridBudget = searchBudget === undefined ? undefined : Math.floor(searchBudget / 5);
 const grids = Array.from({ length: 5 }, () => makePuzzle(9, 3, 3, diff, 'classic', perGridBudget));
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
function generatePuzzle(s: GameState, initialSearchBudget?: number): GameState {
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
        const grids = makeSamurai(diff, initialSearchBudget);
        let activeG = 0, activeI = 0;
        for (let gi = 0; gi < 5; gi++) {
            const idx = grids[gi].val.findIndex((v) => !v);
            if (idx >= 0) { activeG = gi; activeI = idx; break; }
        }
        next.samuraiData = { grids, activeG, activeI };
    } else {
        const p = makePuzzle(N, BW, BH, diff, category, initialSearchBudget);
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
    if (category === 'killer' && s.killerCages) {
        const cage = s.killerCages.find((cg) => cg.cells.includes(i));
        if (cage) cage.cells.forEach((x) => peers.add(x));
    }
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

/* ---------- shared Tailwind class strings ---------- */
const TILE = 'tile tw:rounded-[11px] tw:border-[1.5px] tw:border-(--sidebar-control-border) tw:bg-(--sidebar-control-bg) tw:px-[3px] tw:py-1.5 tw:text-center tw:shadow-[inset_0_1px_0_rgba(255,255,255,.06)] tw:max-[720px]:min-h-11 tw:max-[720px]:rounded-xl tw:max-[720px]:p-1';
const TILE_B = 'tw:block tw:text-[15px] tw:tabular-nums tw:max-[720px]:text-[16px]';
const TILE_SPAN = 'tw:mt-px tw:block tw:text-[10px] tw:uppercase tw:tracking-[.9px] tw:text-(--muted) tw:max-[720px]:text-[11px] tw:max-[720px]:tracking-[.4px]';
const LBTN = `lbtn ${FOCUS_RING} tw:relative tw:grid tw:w-full tw:place-items-center tw:gap-0.5 tw:rounded-[11px] tw:border-[1.5px] tw:border-(--sidebar-control-border) tw:bg-(--sidebar-control-bg) tw:px-[3px] tw:pb-[5px] tw:pt-[7px] tw:text-[10px] tw:uppercase tw:tracking-[.8px] tw:text-(--text) tw:opacity-90 tw:shadow-[inset_0_1px_0_rgba(255,255,255,.06)] tw:transition-[.15s] tw:enabled:hover:-translate-y-0.5 tw:hover:border-(--accent) tw:hover:bg-[color-mix(in_srgb,var(--accent)_20%,var(--sidebar-control-bg))] tw:hover:opacity-100 tw:disabled:cursor-not-allowed tw:disabled:opacity-[.28] tw:max-[720px]:min-w-0 tw:max-[720px]:rounded-[13px]`;
const LBTN_ON = `on tw:border-transparent tw:!bg-(--accent) tw:!text-white tw:opacity-100 ${ACCENT_SURFACE} tw:shadow-[0_8px_18px_color-mix(in_srgb,var(--accent)_35%,transparent)] tw:hover:border-transparent tw:hover:!bg-(--accent) tw:hover:!text-white`;
const MOBILE_ACTION = 'tw:max-[720px]:row-[4] tw:max-[720px]:min-h-[58px] tw:max-[720px]:!flex tw:max-[720px]:flex-col tw:max-[720px]:justify-center tw:max-[720px]:gap-[3px] tw:max-[720px]:py-[7px] tw:max-[720px]:text-[11px] tw:max-[720px]:normal-case tw:max-[720px]:tracking-normal';
const SEG_BTN = `seg-button ${FOCUS_RING} tw:h-[34px] tw:min-w-0 tw:cursor-pointer tw:rounded-[9px] tw:border tw:border-(--stroke) tw:bg-(--glass) tw:px-1 tw:text-[12.5px] tw:font-semibold tw:text-(--muted) tw:transition-all tw:duration-150 tw:hover:-translate-y-px tw:hover:border-(--accent) tw:hover:bg-(--cell-peer) tw:hover:text-(--text) tw:active:scale-[.97]`;
const SEG_ON = `on tw:border-transparent tw:font-bold tw:text-white ${ACCENT_SURFACE} tw:shadow-[0_4px_14px_color-mix(in_srgb,var(--accent)_30%,transparent)] tw:hover:border-transparent tw:hover:bg-(--accent) tw:hover:text-white`;

export default function Hero({ category: routeCategory }: { category: Category }) {
    const { t, href, locale } = useI18n();
    const [st, setSt] = useState<GameState>(() => freshState(routeCategory));
    const [paused, setPaused] = useState(false);
    const [readyCategory, setReadyCategory] = useState<Category | null>(null);
    const [prevCategory, setPrevCategory] = useState<Category>(routeCategory);
    const ready = readyCategory === routeCategory;
    // First mount has no board at all yet; a category switch immediately
    // generates the next board without intermediate stall.
    const initialLoading = readyCategory === null;
    const boardSwitching = !initialLoading && !ready;

    const lastStartedSession = useRef<string | null>(null);
    const lastCompletedSession = useRef<string | null>(null);

    // Synchronous category switch upon prop update (runs before commit/paint for 0ms delay)
    if (readyCategory !== null && prevCategory !== routeCategory) {
        setPrevCategory(routeCategory);
        setPaused(false);
        const initial = freshState(routeCategory);
        setSt(generatePuzzle(initial));
        setReadyCategory(routeCategory);
    }

    const { setGameStarted, confirmDiscard, confirmationOpen } = useGameGuard();
    useEffect(() => { setGameStarted(st.hasPlayed && !st.done); }, [st.hasPlayed, st.done, setGameStarted]);
    useEffect(() => () => setGameStarted(false), [setGameStarted]);
    const shuffle = usePuzzleShuffle(`${st.category}-${st.puzzleId}`, st.CH, st.N);
    const { skip: skipShuffle } = shuffle;
    const stRef = useRef(st);
    useEffect(() => { stRef.current = st; }, [st]);

    const [boardStyle, setBoardStyle] = useState<BoardStyle>('classic');
    const [settingsOpen, setSettingsOpen] = useState(false);
    const [adReason, setAdReason] = useState<AdReason | null>(null);
    const [mistakeAdClaims, setMistakeAdClaims] = useState(0);
    const [mistakeAdPromptedAt, setMistakeAdPromptedAt] = useState(-1);
    const adPuzzleId = useRef(st.puzzleId);

    useEffect(() => {
        const frame = requestAnimationFrame(() => {
            if (adPuzzleId.current !== st.puzzleId) {
                adPuzzleId.current = st.puzzleId;
                setMistakeAdClaims(0);
                setMistakeAdPromptedAt(-1);
                setAdReason(null);
                return;
            }
            const threshold = 5 + mistakeAdClaims * 3;
            if (st.mistakes > threshold && mistakeAdPromptedAt < threshold) {
                setMistakeAdPromptedAt(threshold);
                setAdReason('mistakes');
            }
        });
        return () => cancelAnimationFrame(frame);
    }, [st.puzzleId, st.mistakes, mistakeAdClaims, mistakeAdPromptedAt]);
    useEffect(() => {
        const openSettings = () => setSettingsOpen(true);
        window.addEventListener('sudokuzz:open-settings', openSettings);
        return () => window.removeEventListener('sudokuzz:open-settings', openSettings);
    }, []);

    // Hand the current puzzle to the next document when the player switches
    // language, so an untouched board is not replaced by a new puzzle.
    useEffect(() => {
        const save = () => writeGameSnapshot(stRef.current);
        window.addEventListener(GAME_SNAPSHOT_EVENT, save);
        return () => window.removeEventListener(GAME_SNAPSHOT_EVENT, save);
    }, []);

    const boardRef = useRef<HTMLDivElement>(null);
    const boardShellRef = useRef<HTMLDivElement>(null);
    const padWrapRef = useRef<HTMLDivElement>(null);
    const padRef = useRef<HTMLDivElement>(null);

    // Generate only after hydration; category changes are handled before commit above.
    useEffect(() => {
        if (readyCategory !== null) return;
        const frame = requestAnimationFrame(() => {
            const saved = readGameSnapshot<GameState>();
            if (isRestorable(saved, routeCategory)) {
                setSt(saved);
                if (saved.hasPlayed) {
                    lastStartedSession.current = `${saved.category}-${saved.puzzleId}`;
                }
                if (saved.done) {
                    lastCompletedSession.current = `${saved.category}-${saved.puzzleId}`;
                }
            } else {
                // Bound the first page-load search work on slower phones. If
                // the budget is exhausted, remaining clues stay in place; only
                // removals proven to keep a unique solution are accepted.
                setSt(generatePuzzle(freshState(routeCategory), 50000));
            }
            setReadyCategory(routeCategory);
            setPrevCategory(routeCategory);
        });
        return () => cancelAnimationFrame(frame);
    }, [routeCategory, readyCategory]);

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
        if (!ready || st.done || shuffle.active || confirmationOpen || paused) return;
        const id = setInterval(() => setSt((s) => ({ ...s, t: s.t + 1 })), 1000);
        return () => clearInterval(id);
    }, [st.done, ready, shuffle.active, confirmationOpen, paused]);

    const togglePause = useCallback(() => {
        if (st.done || !ready) return;
        skipShuffle();
        setPaused((p) => !p);
    }, [st.done, ready, skipShuffle]);

    // Track game_start when the user first acts on a puzzle
    useEffect(() => {
        const sessionKey = `${st.category}-${st.puzzleId}`;
        if (st.hasPlayed && !st.done && lastStartedSession.current !== sessionKey) {
            lastStartedSession.current = sessionKey;
            trackGameStart({
                difficulty: st.diff,
                variant: st.category,
                language: locale,
            });
        }
    }, [st.hasPlayed, st.done, st.puzzleId, st.diff, st.category, locale]);

    // Track game_complete when the puzzle is solved (only once per puzzle)
    useEffect(() => {
        const sessionKey = `${st.category}-${st.puzzleId}`;
        if (st.done && lastCompletedSession.current !== sessionKey) {
            lastCompletedSession.current = sessionKey;
            trackGameComplete({
                difficulty: st.diff,
                variant: st.category,
                language: locale,
                duration_seconds: st.t,
            });
        }
    }, [st.done, st.puzzleId, st.diff, st.category, st.t, locale]);

    const hint = useCallback(() => {
        if (paused) return;
        if (stRef.current.hints <= 0) { setAdReason('hints'); return; }
        trackHintUsed({
            difficulty: stRef.current.diff,
            variant: stRef.current.category,
            language: locale,
        });
        setSt(hintAction);
    }, [locale, paused]);

    // Keyboard
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (confirmationOpen || adReason) return;
            if (settingsOpen) { if (e.key === 'Escape') setSettingsOpen(false); return; }
            if (e.key === ' ' || e.code === 'Space') {
                const target = e.target as HTMLElement;
                if (target.closest('input, select, textarea')) return;
                e.preventDefault();
                togglePause();
                return;
            }
            if (paused) {
                if (e.key === 'Escape' || e.key === 'Enter') {
                    setPaused(false);
                    e.preventDefault();
                }
                return;
            }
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
                if (k === 'h' && !s.CH.includes('H')) { hint(); return; }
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
            if (k === 'h' && !s.CH.includes('H')) { hint(); return; }
            const v = s.CH.indexOf(e.key.toUpperCase()) + 1;
            if (v > 0 && v <= s.N) setSt((st2) => placeAction(st2, v));
        };
        document.addEventListener('keydown', handler);
        return () => document.removeEventListener('keydown', handler);
    }, [settingsOpen, skipShuffle, confirmationOpen, adReason, hint, paused, togglePause]);

    // Board font-size fit
    useEffect(() => {
        const shell = boardShellRef.current;
        if (!shell) return;
        const updateFontSize = () => {
            if (st.category === 'samurai') {
                document.querySelectorAll('.samurai-grid').forEach((el) => {
                    const g = el as HTMLDivElement;
                    g.style.fontSize = g.clientWidth / 9 + 'px';
                });
            } else if (boardRef.current) {
                boardRef.current.style.fontSize = shell.clientWidth / st.N + 'px';
            }
        };
        updateFontSize();
        const ro = new ResizeObserver(updateFontSize);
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
    const newGame = useCallback(() => confirmDiscard(() => {
        setPaused(false);
        trackNewGame({
            difficulty: stRef.current.diff,
            variant: stRef.current.category,
            language: locale,
        });
        setSt((s) => generatePuzzle(s));
    }), [confirmDiscard, locale]);
    const selectCell = (i: number) => {
        if (paused) return;
        setSt((s) => ({ ...s, sel: i }));
    };
    const place = (v: number) => {
        if (paused) return;
        if (stRef.current.category === 'samurai') setSt((s) => placeSamurai(s, v));
        else setSt((s) => placeAction(s, v));
    };
    const erase = () => {
        if (paused) return;
        if (stRef.current.category === 'samurai') setSt(eraseSamurai);
        else setSt(eraseAction);
    };
    const completeAdReward = () => {
        if (adReason === 'mistakes') {
            setMistakeAdClaims((count) => count + 1);
        } else if (adReason === 'hints') {
            trackHintUsed({
                difficulty: stRef.current.diff,
                variant: stRef.current.category,
                language: locale,
            });
            setSt((current) => hintAction({ ...current, hints: 1 }));
        }
    };
    const undo = () => {
        if (paused) return;
        setSt(undoAction);
    };
    const redo = () => {
        if (paused) return;
        setSt(redoAction);
    };
    const toggleNotes = () => {
        if (paused) return;
        setSt((s) => ({ ...s, noteMode: !s.noteMode }));
    };
    const setGridSize = (g: GridSize) => {
        if (g === st.gridSize) return;
        confirmDiscard(() => {
            setPaused(false);
            setSt((s) => generatePuzzle({ ...s, gridSize: g }));
        });
    };
    const setDiff = (d: Diff) => {
        if (d === st.diff) return;
        confirmDiscard(() => {
            setPaused(false);
            trackDifficultySelected({
                difficulty: d,
                variant: st.category,
                language: locale,
            });
            setSt((s) => generatePuzzle({ ...s, diff: d }));
        });
    };

    // Only the very first mount replaces the hero with a placeholder
    // (kept at full game-screen height so content below never jumps up).
    // On category changes we fall through and keep rendering the whole
    // hero with the previous board; the board shell shows a small
    // overlay until the new puzzle is ready (see boardSwitching below).
    if (initialLoading) return <div className="app loading-game tw:flex tw:h-[calc(100dvh-var(--navh))] tw:min-h-[calc(100dvh-var(--navh))] tw:items-center tw:justify-center" aria-live="polite" aria-busy="true"><LoadingBoard name={t.nav.categories[routeCategory]} /></div>;

    const cfg = CATEGORY_CONFIG[st.category];
    const isSam = st.category === 'samurai';
    const count = isSam ? 9 : st.N;
    const diagSet = st.category === 'diagonal' ? getDiagonalCells(st.N) : new Set<number>();
    const windSet = st.category === 'windoku' ? getWindokuCells(st.N) : new Set<number>();
    const modeLbl = [gridDisplayLabel(st.gridSize, t), t.difficulty[st.diff], t.nav.categories[st.category]].join(' · ');
    const padLbl = st.category === 'alphabet' ? t.game.padAlphabet : isSam ? t.game.padNumbers : t.nav.categories[st.category];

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
        return range(N).map((r) => (
            <div key={r} className="board-row" role="row">
            {range(N).map((c) => {
            const i = r * N + c;
            const right: 'none' | 'soft' | 'hard' = c === N - 1 ? 'none' : (c + 1) % BW === 0 ? 'hard' : 'soft';
            const bottom: 'none' | 'soft' | 'hard' = r === N - 1 ? 'none' : (r + 1) % BH === 0 ? 'hard' : 'soft';
            const diag = diagSet.has(i);
            const windoku = windSet.has(i);
            let cage: { top: boolean; bottom: boolean; left: boolean; right: boolean } | undefined;
            if (st.category === 'killer' && cageLookup[i] !== undefined) {
                const cageData = st.killerCages![cageLookup[i]];
                const cSet = new Set(cageData.cells);
                cage = {
                    top: r === 0 || !cSet.has((r - 1) * N + c),
                    bottom: r === N - 1 || !cSet.has((r + 1) * N + c),
                    left: c === 0 || !cSet.has(r * N + (c - 1)),
                    right: c === N - 1 || !cSet.has(r * N + (c + 1))
                };
            }
            const sameBox = Math.floor(r / BH) === Math.floor(sr / BH) && Math.floor(c / BW) === Math.floor(sc / BW);
            let peer = r === sr || c === sc || sameBox;
            if (extraGroups(st.category,N).some(g=>g.includes(sel)&&g.includes(i))) peer=true;
            if (st.category === 'killer' && cageLookup[sel] !== undefined && cageLookup[sel] === cageLookup[i]) peer = true;
            const same = !!sv && val[i] === sv;
            const wrong = !!val[i] && !given[i] && val[i] !== sol[i];
            let killerSum: number | undefined;
            if (st.category === 'killer' && cageLookup[i] !== undefined) {
                const cageData = st.killerCages![cageLookup[i]];
                const sorted = [...cageData.cells].sort((a, b) => {
                    const ra = Math.floor(a / N), ca = a % N, rb = Math.floor(b / N), cb = b % N;
                    return ra !== rb ? ra - rb : ca - cb;
                });
                if (sorted[0] === i) killerSum = cageData.sum;
            }
            return (
                <Cell key={i} i={i} style={boardStyle} right={right} bottom={bottom}
                    given={given[i]} wrong={wrong} sel={i === sel} peer={peer} same={same}
                    diag={diag} windoku={windoku} cage={cage}
                    v={val[i]} valChar={val[i] ? CH[val[i] - 1] : ''} notes={notes[i]} killerSum={killerSum}
                    shuffleGlyph={shuffle.glyph(i)}
                    onClick={() => selectCell(i)} />
            );
            })}
            </div>
        ));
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
            <div className="samurai-container tw:relative tw:size-full">
                {samuraiData.grids.map((gd, gi) => {
                    const active = gi === samuraiData.activeG;
                    const si = samuraiData.activeI;
                    const sr = Math.floor(si / 9), sc = si % 9, sv = gd.val[si];
                    return (
                        <div key={gi} role="grid" aria-label={`${t.game.sudokuPuzzle} ${gi + 1}`} className="samurai-grid tw:absolute tw:grid tw:select-none tw:overflow-hidden tw:rounded-lg tw:border-2 tw:border-(--line-hard) tw:bg-(--board-bg) tw:shadow-[0_8px_24px_rgba(0,0,0,0.4)] tw:[grid-template-columns:repeat(9,1fr)] tw:[grid-template-rows:repeat(9,1fr)]" style={{ '--nb': 3, top: positions[gi].top, left: positions[gi].left, width: positions[gi].w, height: positions[gi].h, zIndex: gi === 4 ? 2 : 1 } as React.CSSProperties}>
                            {range(9).map((r) => (
                                <div key={r} className="board-row" role="row">
                                {range(9).map((c) => {
                                const i = r * 9 + c;
                                const right: 'none' | 'soft' | 'hard' = c === 8 ? 'none' : (c + 1) % 3 === 0 ? 'hard' : 'soft';
                                const bottom: 'none' | 'soft' | 'hard' = r === 8 ? 'none' : (r + 1) % 3 === 0 ? 'hard' : 'soft';
                                let peer = false, same = false, selCell = false;
                                if (active) {
                                    const sameBox = Math.floor(r / 3) === Math.floor(sr / 3) && Math.floor(c / 3) === Math.floor(sc / 3);
                                    peer = r === sr || c === sc || sameBox;
                                    same = !!sv && gd.val[i] === sv;
                                    selCell = i === si;
                                }
                                const shuffleGlyph = shuffle.glyph(i, gi);
                                const wrong = !!gd.val[i] && !gd.given[i] && gd.val[i] !== gd.sol[i];
                                return (
                                    <Cell
                                        key={i}
                                        i={i}
                                        style={boardStyle}
                                        right={right}
                                        bottom={bottom}
                                        samurai
                                        given={gd.given[i]}
                                        wrong={wrong}
                                        sel={selCell}
                                        peer={peer}
                                        same={same}
                                        diag={false}
                                        windoku={false}
                                        v={gd.val[i]}
                                        valChar={gd.val[i] ? CH[gd.val[i] - 1] : ''}
                                        notes={gd.notes[i]}
                                        shuffleGlyph={shuffleGlyph}
                                        onClick={() => setSt((st2) => ({ ...st2, samuraiData: { ...st2.samuraiData!, activeG: gi, activeI: i } }))}
                                    />
                                );
                                })}
                                </div>
                            ))}
                        </div>
                    );
                })}
            </div>
        );
    };

    /* ---------- render ---------- */
    return (
        <div className="app tw:flex tw:h-[calc(100dvh-var(--navh))] tw:gap-(--gap) tw:p-(--pad) tw:max-[720px]:grid tw:max-[720px]:h-auto tw:max-[720px]:min-h-[calc(100dvh-var(--navh))] tw:max-[720px]:auto-rows-min tw:max-[720px]:grid-cols-[repeat(12,minmax(0,1fr))] tw:max-[720px]:items-stretch tw:max-[720px]:content-start tw:max-[720px]:gap-1.5 tw:max-[720px]:p-2.5">
            <div className="mobile-selectors tw:hidden tw:max-[720px]:col-span-full tw:max-[720px]:row-[1] tw:max-[720px]:grid tw:max-[720px]:grid-cols-3 tw:max-[720px]:gap-[7px]" aria-label={t.game.puzzleOptions}>
                <label className="mobile-select">
                    <select className="mobile-select-input" aria-label={t.game.categoryLabel} value={st.category} onChange={(e) => { const next = e.target.value as Category; const link = document.querySelector<HTMLAnchorElement>(`.nav-cat[href="${href(`/${next}`)}"]`); if (link) link.click(); else window.location.href = href(`/${next}`); }}>
                        {CATEGORIES.map((item) => <option key={item} value={item}>{t.nav.categories[item]}</option>)}
                    </select>
                </label>
                <label className="mobile-select">
                    <select className="mobile-select-input" aria-label={t.game.difficultyLabel} value={st.diff} onChange={(e) => setDiff(e.target.value as Diff)}>
                        {DIFFICULTIES.map((item) => <option key={item} value={item}>{t.difficulty[item]}</option>)}
                    </select>
                </label>
                <label className="mobile-select">
                    <select className="mobile-select-input" aria-label={t.game.gridSizeLabel} value={st.gridSize} onChange={(e) => setGridSize(e.target.value as GridSize)}>
                        {cfg.grids.map((item) => <option key={item} value={item}>{gridDisplayLabel(item, t)}</option>)}
                    </select>
                </label>
            </div>
            {/* Left sidebar */}
          
<div className="lbar tw:flex tw:min-h-0 tw:basis-(--leftw) tw:flex-col tw:gap-2 tw:max-[720px]:contents">
    <div className="lcard tw:flex tw:min-h-0 tw:flex-1 tw:flex-col tw:gap-1.5 tw:overflow-hidden tw:rounded-2xl tw:border tw:border-(--stroke) tw:bg-(--sidebar-bg) tw:px-[7px] tw:py-[9px] tw:shadow-[0_30px_70px_rgba(0,0,0,0.45)] tw:max-[720px]:contents">

        {/* Time / Pause */}
        <button
            type="button"
            className={`${TILE} ${FOCUS_RING} tw:group tw:relative tw:flex tw:w-full tw:items-center tw:justify-center tw:gap-2 tw:cursor-pointer tw:text-(--text) tw:transition-[border-color,transform,box-shadow] tw:hover:border-(--accent) tw:hover:shadow-[0_4px_14px_rgba(0,0,0,0.2)] tw:active:translate-y-0 tw:hover:-translate-y-0.5 tw:disabled:pointer-events-none tw:max-[720px]:col-[1/5] tw:max-[720px]:row-[2]`}
            id="pauseBtn"
            onClick={togglePause}
            title={paused ? `${t.game.resume} (Space)` : `${t.game.pause} (Space)`}
            aria-label={paused ? t.game.resume : t.game.pause}
            disabled={st.done || !ready}
        >
            <span className="tw:flex tw:size-6 tw:shrink-0 tw:items-center tw:justify-center tw:rounded-full tw:bg-(--accent) tw:text-white tw:shadow-[0_3px_8px_color-mix(in_srgb,var(--accent)_35%,transparent)] tw:transition-transform group-hover:tw:scale-105">
                {paused ? (
                    <svg
                        className="tw:size-[14px] tw:shrink-0 tw:max-[720px]:size-4"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                    >
                        <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                ) : (
                    <svg
                        className="tw:size-[14px] tw:shrink-0 tw:max-[720px]:size-4"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                    >
                        <rect x="6" y="4" width="4" height="16" rx="1.5" />
                        <rect x="14" y="4" width="4" height="16" rx="1.5" />
                    </svg>
                )}
            </span>
            <div className="tw:flex tw:flex-col tw:items-center tw:justify-center">
                <b className={`${TILE_B} tw:!leading-none`}>{fmtTime(st.t)}</b>
                <span className={`${TILE_SPAN} tw:!mt-0.5 tw:!leading-none`}>{paused ? t.game.paused : t.game.time}</span>
            </div>
        </button>

        {/* Mistakes */}
        <div className={`${TILE} tw:max-[720px]:col-[5/9] tw:max-[720px]:row-[2]`} id="mistTile">
            <b
                id="mist"
                className={`${TILE_B}${st.mistakes > 5 + mistakeAdClaims * 3 ? ' tw:!text-red-500' : ' tw:text-(--text)'}`}
            >
                {st.mistakes}/{5 + mistakeAdClaims * 3}
            </b>
            <span className={TILE_SPAN}>{t.game.mistakes}</span>
        </div>

        {/* Empty */}
        <div className={`${TILE} tw:max-[720px]:hidden`}>
            <b id="left" className={TILE_B}>{emptyLeft}</b>
            <span className={TILE_SPAN}>{t.game.empty}</span>
        </div>

        <div className="lgroup tw:mt-auto tw:flex tw:flex-col tw:gap-1.5 tw:max-[720px]:contents">
            <div className="sep tw:my-px tw:h-px tw:bg-white/[.08] tw:max-[720px]:hidden" />

            {/* Undo */}
            <button
                className={`${LBTN} ${MOBILE_ACTION} tw:max-[720px]:col-[1/4] tw:max-[720px]:!flex-row tw:max-[720px]:!items-center tw:max-[720px]:!justify-center tw:max-[720px]:!gap-1 tw:max-[720px]:!h-9 tw:max-[720px]:!min-h-0 tw:max-[720px]:!px-1 tw:max-[720px]:!py-1 tw:max-[720px]:!text-center tw:max-[720px]:whitespace-nowrap`}
                id="undoBtn"
                title={t.game.undoTitle}
                disabled={st.undoStack.length === 0 || paused}
                onClick={undo}
            >
                <svg className="tw:size-[15px] tw:shrink-0 tw:max-[720px]:!size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 7v6h6" />
                    <path d="M21 17a9 9 0 0 0-15-6.7L3 13" />
                </svg>
                <span>{t.game.undo}</span>
            </button>

            {/* Redo */}
            <button
                className={`${LBTN} ${MOBILE_ACTION} tw:max-[720px]:col-[4/7] tw:max-[720px]:!flex-row tw:max-[720px]:!items-center tw:max-[720px]:!justify-center tw:max-[720px]:!gap-1 tw:max-[720px]:!h-9 tw:max-[720px]:!min-h-0 tw:max-[720px]:!px-1 tw:max-[720px]:!py-1 tw:max-[720px]:!text-center tw:max-[720px]:whitespace-nowrap`}
                id="redoBtn"
                title={t.game.redoTitle}
                disabled={st.redoStack.length === 0 || paused}
                onClick={redo}
            >
                <svg className="tw:size-[15px] tw:shrink-0 tw:max-[720px]:!size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 7v6h-6" />
                    <path d="M3 17a9 9 0 0 1 15-6.7L21 13" />
                </svg>
                <span>{t.game.redo}</span>
            </button>

            {/* Erase */}
            <button
                className={`${LBTN} ${MOBILE_ACTION} tw:max-[720px]:col-[10/13] tw:max-[720px]:!flex-row tw:max-[720px]:!items-center tw:max-[720px]:!justify-center tw:max-[720px]:!gap-1 tw:max-[720px]:!h-9 tw:max-[720px]:!min-h-0 tw:max-[720px]:!px-1 tw:max-[720px]:!py-1 tw:max-[720px]:!text-center tw:max-[720px]:whitespace-nowrap`}
                id="eraseBtn"
                title={t.game.eraseTitle}
                disabled={paused}
                onClick={erase}
            >
                <svg className="tw:size-[15px] tw:shrink-0 tw:max-[720px]:!size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 16 14 6a2 2 0 0 1 3 0l4 4a2 2 0 0 1 0 3l-7 7H8z" />
                    <path d="M6 20h14" />
                </svg>
                <span>{t.game.erase}</span>
            </button>

            {/* Notes */}
            <button
                className={`${LBTN}${st.noteMode ? ` ${LBTN_ON}` : ''} ${MOBILE_ACTION} tw:max-[720px]:col-[7/10] tw:max-[720px]:!flex-row tw:max-[720px]:!items-center tw:max-[720px]:!justify-center tw:max-[720px]:!gap-1 tw:max-[720px]:!h-9 tw:max-[720px]:!min-h-0 tw:max-[720px]:!px-1 tw:max-[720px]:!py-1 tw:max-[720px]:!text-center tw:max-[720px]:whitespace-nowrap`}
                id="noteBtn"
                title={t.game.notesTitle}
                aria-pressed={st.noteMode}
                disabled={paused}
                onClick={toggleNotes}
            >
                <svg className="tw:size-[15px] tw:shrink-0 tw:max-[720px]:!size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
                </svg>
                <span>{t.game.notes}</span>
                <em
                    className="badge tw:absolute tw:-top-[5px] tw:-right-[3px] tw:rounded-[7px] tw:bg-(--text) tw:px-1 tw:text-[8px] tw:font-extrabold tw:text-(--bg) tw:max-[720px]:right-[-2px] tw:max-[720px]:text-[9px]"
                    style={{ display: st.noteMode ? 'block' : 'none' }}
                >
                    {t.game.noteOn}
                </em>
            </button>

            {/* Hint */}
            <button
                className={`${LBTN} tw:max-[720px]:col-[9/13] tw:max-[720px]:row-[2] tw:max-[720px]:min-h-11 tw:max-[720px]:w-auto tw:max-[720px]:flex-col tw:max-[720px]:gap-0.5 tw:max-[720px]:rounded-xl tw:max-[720px]:py-[3px] tw:max-[720px]:text-[12px] tw:max-[720px]:font-semibold tw:max-[720px]:normal-case tw:max-[720px]:tracking-normal`}
                id="hintBtn"
                title={st.hints > 0 ? t.game.hintTitle : t.game.hintSponsorTitle}
                onClick={hint}
                disabled={st.done || paused}
            >
                <svg className="tw:size-[15px] tw:max-[720px]:size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 18h6" />
                    <path d="M10 22h4" />
                    <path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
                </svg>
                {t.game.hint}
                <em className="badge tw:absolute tw:-top-[5px] tw:-right-[3px] tw:rounded-[10px] tw:bg-green-500 tw:px-1.5 tw:py-0.5 tw:text-[12px] tw:font-extrabold tw:text-white tw:max-[720px]:top-0 tw:max-[720px]:right-0 tw:max-[720px]:text-[10px]">
                    {st.hints > 0 ? st.hints : t.game.ad}
                </em>
            </button>

            {/* Settings */}
            <button
                className={`${LBTN} tw:max-[720px]:hidden`}
                id="settingsBtn"
                title={t.game.settings}
                onClick={() => setSettingsOpen(true)}
            >
                <svg className="tw:size-[15px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
                {t.game.settings}
            </button>
        </div>
    </div>
</div>


            {/* Board (hero gameplay) */}
            <div className="mid tw:flex tw:basis-(--board) tw:items-start tw:justify-center tw:max-[720px]:col-span-full tw:max-[720px]:row-[3] tw:max-[720px]:h-(--board) tw:max-[720px]:w-(--board) tw:max-[720px]:flex-none tw:max-[720px]:items-stretch tw:max-[720px]:justify-self-center">
                <div className={`board-shell${shuffle.active ? ' is-shuffling' : ''} tw:relative tw:h-(--board) tw:w-(--board) tw:max-h-full tw:max-w-full`} ref={boardShellRef} aria-busy={shuffle.active || boardSwitching} aria-label={t.game.sudokuPuzzle} onPointerDownCapture={shuffle.skip}>
                    <div className={`board-stage tw:relative tw:size-full tw:transition-[filter,opacity] tw:duration-200 ${paused ? 'tw:filter tw:blur-[14px] tw:select-none tw:pointer-events-none tw:opacity-40' : ''}`}>
                        {isSam ? (
                            <>
                                <div className="board tw:hidden" ref={boardRef} />
                                {renderSamuraiBoard()}
                            </>
                        ) : (
                            <div
                                id="board"
                                role="grid"
                                aria-label={t.game.sudokuPuzzle}
                                className={boardGridClasses(boardStyle)}
                                ref={boardRef}
                                style={{ '--n': st.N, '--nb': st.BW } as React.CSSProperties}
                            >
                                {renderStandardBoard()}
                            </div>
                        )}
                    </div>
                    {boardSwitching && (
                        <div className="board-switching tw:absolute tw:inset-0 tw:z-[5] tw:grid tw:place-items-center tw:rounded-xl tw:bg-(--win-bg) tw:text-sm tw:text-(--val-color) tw:backdrop-blur-[3px]" aria-live="polite">{t.game.preparingPuzzle}</div>
                    )}
                    {paused && !st.done && (
                        <div
                            className="pause-overlay tw:absolute tw:inset-0 tw:z-[6] tw:flex tw:cursor-pointer tw:items-center tw:justify-center tw:rounded-xl tw:bg-[color-mix(in_srgb,var(--panel-bg)_70%,transparent)] tw:backdrop-blur-[4px] tw:animate-[pop_.2s_ease]"
                            role="dialog"
                            aria-modal="true"
                            aria-label={t.game.gamePaused}
                            onClick={() => setPaused(false)}
                        >
                            <div
                                className="tw:flex tw:flex-col tw:items-center tw:gap-3.5 tw:p-6 tw:text-center"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <button
                                    type="button"
                                    className={`tw:group ${FOCUS_RING} tw:grid tw:size-16 tw:cursor-pointer tw:place-items-center tw:rounded-full tw:border tw:border-(--panel-border) tw:bg-(--panel-bg) tw:text-(--accent) tw:shadow-[0_12px_30px_rgba(0,0,0,0.35)] tw:transition-all tw:hover:scale-105 tw:hover:border-(--accent) tw:hover:text-white tw:hover:bg-(--accent)`}
                                    onClick={() => setPaused(false)}
                                    title={t.game.resume}
                                    aria-label={t.game.resume}
                                >
                                    <svg className="tw:size-8 tw:translate-x-0.5 tw:fill-current" viewBox="0 0 24 24">
                                        <polygon points="5 3 19 12 5 21 5 3" />
                                    </svg>
                                </button>
                                <div>
                                    <h2 className={`tw:text-2xl tw:font-bold ${GRADIENT_TEXT}`}>
                                        {t.game.gamePaused}
                                    </h2>
                                    <p className="tw:mt-1 tw:text-xs tw:tabular-nums tw:text-(--muted)">
                                        {fmtTime(st.t)}
                                    </p>
                                    <p className="tw:mt-1.5 tw:text-[11px] tw:text-(--muted-2)">
                                        <kbd className="tw:rounded-[4px] tw:border tw:border-white/[.14] tw:bg-white/[.08] tw:px-1.5 tw:py-0.5 tw:text-[9.5px]">Space</kbd> {t.game.resume}
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    className={`newgame ${FOCUS_RING} tw:cursor-pointer tw:rounded-xl tw:border-0 tw:bg-(--accent) tw:px-6 tw:py-2.5 tw:text-[13px] tw:font-bold tw:text-white tw:shadow-[0_12px_26px_color-mix(in_srgb,var(--accent)_32%,transparent)] tw:transition-[.15s] tw:hover:-translate-y-0.5 tw:hover:brightness-110`}
                                    onClick={() => setPaused(false)}
                                >
                                    {t.game.resume}
                                </button>
                            </div>
                        </div>
                    )}
                    {st.done && (
                        <div className="win show tw:absolute tw:inset-0 tw:z-[5] tw:grid tw:place-items-center tw:rounded-xl tw:bg-(--win-bg) tw:text-center tw:backdrop-blur-[6px] tw:animate-[pop_.35s_ease]">
                            <div>
                                <h2 className={`tw:text-[30px] ${GRADIENT_TEXT}`}>{t.game.solved}</h2>
                                <p id="winTxt" className="tw:mx-0 tw:my-2 tw:mb-4 tw:text-(--muted)">
                                    {format(t.game.solvedSummary, {
                                        size: isSam
                                            ? `${t.nav.categories.samurai} ${t.game.fiveGrid}`
                                            : gridDisplayLabel(st.gridSize, t),
                                        difficulty: t.difficulty[st.diff],
                                        time: fmtTime(st.t),
                                        mistakes: st.mistakes,
                                    })}
                                </p>
                                <button className={`newgame ${FOCUS_RING} tw:cursor-pointer tw:rounded-xl tw:border-0 tw:bg-(--accent) tw:px-[26px] tw:py-2.5 tw:text-[13px] tw:font-bold tw:text-white tw:shadow-[0_12px_26px_color-mix(in_srgb,var(--accent)_32%,transparent)] tw:transition-[.15s] tw:hover:-translate-y-0.5 tw:hover:brightness-110`} onClick={newGame}>{t.game.playAgain}</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Right sidebar */}
            <div className="rbar tw:flex tw:min-h-0 tw:min-w-0 tw:flex-1 tw:flex-col tw:gap-2.5 tw:max-[720px]:contents">
                 
 
<aside className="panel tw:flex tw:min-h-0 tw:flex-1 tw:flex-col tw:gap-2.5 tw:overflow-hidden tw:rounded-[18px] tw:border tw:border-(--panel-border) tw:bg-(--panel-bg) tw:p-[13px] tw:shadow-[0_30px_70px_rgba(0,0,0,0.45)] tw:backdrop-blur-[14px] tw:max-[720px]:contents">
    <div className="mode-label tw:py-0.5 tw:text-center tw:text-[11px] tw:font-semibold tw:uppercase tw:tracking-[.7px] tw:text-(--muted) tw:max-[720px]:hidden" id="modeLbl">{modeLbl}</div>

    <section className="card tw:flex tw:flex-none tw:flex-col tw:gap-3.5 tw:rounded-[14px] tw:border tw:border-(--stroke) tw:bg-(--glass) tw:p-3 tw:max-[720px]:hidden">
        <div className="tw:flex tw:flex-col tw:gap-1.5">
            <div className="lbl tw:text-[10.5px] tw:font-semibold tw:uppercase tw:tracking-[1.3px] tw:text-(--muted)">{t.game.gridSize}</div>
            <div className="seg tw:grid tw:gap-1.5" id="sizeSeg" style={{ gridTemplateColumns: `repeat(${cfg.grids.length}, minmax(0, 1fr))` }}>
                {cfg.grids.map((g) => (
                    <button
                        key={g}
                        data-size={g}
                        aria-pressed={st.gridSize === g}
                        className={`${SEG_BTN}${st.gridSize === g ? ` ${SEG_ON} tw:!border-(--accent) tw:!shadow-none tw:!text-[16px] tw:!border-2` : ''}`}
                        onClick={() => setGridSize(g)}
                    >
                        {gridDisplayLabel(g, t)}
                    </button>
                ))}
            </div>
        </div>

        <div className="tw:flex tw:flex-col tw:gap-1.5">
            <div className="lbl tw:text-[10.5px] tw:font-semibold tw:uppercase tw:tracking-[1.3px] tw:text-(--muted)">{t.game.difficulty}</div>
            <div className="seg tw:grid tw:gap-1.5" id="diffSeg" style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}>
                {DIFFICULTIES.map((d) => (
                    <button
                        key={d}
                        data-d={d}
                        aria-pressed={st.diff === d}
                        className={`${SEG_BTN}${st.diff === d ? ` ${SEG_ON} tw:!border-(--accent) tw:!shadow-none tw:!text-[16px] tw:!border-2` : ''}`}
                        onClick={() => setDiff(d)}
                    >
                        {t.difficulty[d]}
                    </button>
                ))}
            </div>
        </div>
    </section>

    


<section className="card grow tw:flex tw:min-h-0 tw:flex-1 tw:flex-col tw:gap-[7px] tw:rounded-[14px] tw:border tw:border-(--stroke) tw:bg-(--glass) tw:p-2.5 tw:max-[720px]:col-span-full tw:max-[720px]:row-[5] tw:max-[720px]:border-0 tw:max-[720px]:bg-transparent tw:max-[720px]:p-0">
    <div
        className="lbl tw:text-[9.5px] tw:uppercase tw:tracking-[1.3px] tw:text-(--muted) tw:max-[720px]:hidden"
        id="padLbl"
    >
        {padLbl}
    </div>

    <div
        className="padwrap tw:flex tw:min-h-0 tw:flex-1 tw:items-center tw:justify-center tw:max-[720px]:block"
        id="padWrap"
        ref={padWrapRef}
    >
        <div
            className="pad tw:grid tw:justify-center tw:gap-1.5 tw:content-center tw:max-[720px]:w-full tw:max-[720px]:gap-[7px]"
           
style={{
    gridTemplateColumns: `repeat(${
        count === 16 ? 8 : count === 12 ? 6 : count
    }, minmax(0, 1fr))`,
}}

            id="pad"
            data-symbol-count={count}
            ref={padRef}
        >
            {range(count).map((v) => {
                const n = v + 1;

                const placed = isSam
                    ? st.samuraiData!.grids.reduce(
                          (acc, gd) =>
                              acc +
                              gd.val.filter(
                                  (x, i) => x === n && x === gd.sol[i]
                              ).length,
                          0
                      )
                    : st.val.filter(
                          (x, idx) => x === n && x === st.sol[idx]
                      ).length;

                const total = isSam ? 45 : count;
                const done = placed >= total;

                return (
                    <button
                        key={n}
                        className={`key ${FOCUS_RING} tw:relative tw:grid tw:h-(--ks) tw:w-(--ks) tw:place-items-center tw:rounded-[11px] tw:border tw:border-white/[.09] tw:[background:var(--key-bg)] tw:font-bold tw:text-(--text) tw:text-[calc(var(--ks)*0.42)] tw:transition-[.13s] tw:active:translate-y-0 tw:hover:-translate-y-0.5 tw:hover:border-(--accent) tw:hover:shadow-[0_8px_18px_rgba(0,0,0,0.35)] tw:max-[720px]:aspect-square tw:max-[720px]:h-auto tw:max-[720px]:w-full tw:max-[720px]:min-w-0 tw:max-[720px]:rounded-lg tw:max-[720px]:border-[color-mix(in_srgb,var(--accent)_24%,var(--panel-border))] tw:max-[720px]:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--panel-bg)_78%,var(--accent)_12%),var(--bg))] tw:max-[720px]:text-[clamp(20px,2vw,20px)] ${
                            done ? 'done tw:pointer-events-none tw:opacity-[.26]' : ''
                        }`}
                        data-v={n}
                        disabled={paused}
                        onClick={() => place(n)}
                    >
                        {st.CH[n - 1]}

                        <i className="tw:absolute tw:bottom-px tw:right-1 tw:not-italic tw:text-[8px] tw:text-(--muted-2) tw:max-[720px]:hidden">
                            {total - placed > 0 ? total - placed : '✓'}
                        </i>
                    </button>
                );
            })}
        </div>
    </div>
</section>




    {/* <button className={`newgame ${FOCUS_RING} tw:cursor-pointer tw:rounded-xl tw:border-0 tw:bg-(--accent) tw:px-2.5 tw:py-2.5 tw:text-[13px] tw:font-bold tw:text-white tw:shadow-[0_12px_26px_color-mix(in_srgb,var(--accent)_32%,transparent)] tw:transition-[.15s] tw:max-[720px]:col-span-full tw:max-[720px]:row-[6] tw:max-[720px]:rounded-xl tw:max-[720px]:px-[9px] tw:max-[720px]:py-[9px] tw:hover:-translate-y-0.5 tw:hover:brightness-110`} onClick={newGame}>{t.game.newGame}</button> */}
    
<button
    className={`newgame ${FOCUS_RING} tw:cursor-pointer tw:rounded-xl tw:border-0 tw:bg-(--accent) tw:px-2.5 tw:py-2.5 tw:text-[13px] tw:font-bold tw:text-white tw:shadow-[0_12px_26px_color-mix(in_srgb,var(--accent)_32%,transparent)] tw:transition-[.15s] tw:hover:-translate-y-0.5 tw:hover:brightness-110 tw:max-[720px]:hidden`}
    onClick={newGame}
>
    {t.game.newGame}
</button>


    <p className="hintline tw:flex-none tw:text-center tw:text-[10px] tw:leading-[1.5] tw:text-(--muted-2) tw:max-[720px]:hidden"><kbd className="tw:rounded-[5px] tw:border tw:border-white/[.12] tw:bg-white/[.08] tw:px-1 tw:py-px tw:text-[9px]">↑↓←→</kbd> {t.game.hintLine.move} · <kbd className="tw:rounded-[5px] tw:border tw:border-white/[.12] tw:bg-white/[.08] tw:px-1 tw:py-px tw:text-[9px]">1-9 / A-P</kbd> {t.game.hintLine.fill} · <kbd className="tw:rounded-[5px] tw:border tw:border-white/[.12] tw:bg-white/[.08] tw:px-1 tw:py-px tw:text-[9px]">Del</kbd> {t.game.hintLine.erase} · <kbd className="tw:rounded-[5px] tw:border tw:border-white/[.12] tw:bg-white/[.08] tw:px-1 tw:py-px tw:text-[9px]">N</kbd> {t.game.hintLine.notes} · <kbd className="tw:rounded-[5px] tw:border tw:border-white/[.12] tw:bg-white/[.08] tw:px-1 tw:py-px tw:text-[9px]">H</kbd> {t.game.hintLine.hint} · <kbd className="tw:rounded-[5px] tw:border tw:border-white/[.12] tw:bg-white/[.08] tw:px-1 tw:py-px tw:text-[9px]">Space</kbd> {t.game.pause}</p>
</aside>


                 

{/* <div
  className="adwrap tw:relative tw:h-(--adh) tw:flex-none tw:overflow-hidden tw:rounded-2xl tw:border tw:border-(--panel-border) tw:bg-(--ad-bg) tw:shadow-[0_18px_40px_rgba(0,0,0,0.12)] tw:max-[720px]:col-span-full tw:max-[720px]:row-[7] tw:max-[720px]:h-[62px] tw:max-[720px]:w-full tw:max-[720px]:rounded-xl"
  id="adBox"
>
  <span className="adtag tw:absolute tw:left-[9px] tw:top-[0px] tw:z-[3] tw:rounded-[5px] tw:px-1.5 tw:py-0.5 tw:text-[8px] tw:uppercase tw:tracking-[1.3px] tw:text-(--ad-tag-color) tw:max-[720px]:text-[9px]">
    {t.game.ad}
  </span>

  <a
    className="ad group tw:relative tw:flex tw:h-full tw:cursor-pointer tw:items-center tw:gap-3 tw:px-[15px] tw:py-2.5 tw:no-underline tw:text-(--text) tw:max-[720px]:gap-2 tw:max-[720px]:px-3 tw:max-[720px]:py-2 tw:bg-[linear-gradient(120deg,color-mix(in_srgb,var(--accent)_16%,transparent),color-mix(in_srgb,var(--accent-2)_12%,transparent)_55%,color-mix(in_srgb,var(--accent)_8%,transparent))]"
    href="https://swipepost-platform.vercel.app/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <div className="adimg tw:grid tw:size-11 tw:shrink-0 tw:place-items-center tw:rounded-xl tw:bg-(--accent) tw:text-xl tw:shadow-none tw:max-[720px]:size-[34px] tw:max-[720px]:rounded-[9px] tw:max-[720px]:text-base">
      🖼️
    </div>

    <div className="adtxt tw:min-w-0">
      <b className="tw:mb-0.5 tw:block tw:text-[13px] tw:font-bold tw:max-[720px]:text-[12px]">
        {t.ad.swipePostTitle}
      </b>
      <span className="tw:block tw:text-[10px] tw:leading-[1.4] tw:text-(--muted) tw:max-[720px]:text-[10px]">
        {t.ad.swipePostBody}
      </span>
    </div>

    <div className="adcta tw:ml-auto tw:whitespace-nowrap tw:rounded-[10px] tw:bg-(--text) tw:px-3.5 tw:py-[7px] tw:text-[11px] tw:font-bold tw:text-(--bg) tw:max-[720px]:px-[9px] tw:max-[720px]:py-1.5 tw:max-[720px]:text-[10px]">
      {t.ad.tryNow}
    </div>
  </a>
</div> */}


            </div>

            <SettingsModal
                open={settingsOpen}
                onClose={() => setSettingsOpen(false)}
                boardStyle={boardStyle}
                onBoardStyle={(style) => { setBoardStyle(style); try { localStorage.setItem('sudoku-board', style); } catch {} }}
            />
            {adReason && (
                <AdInterstitial
                    reason={adReason}
                    onClose={() => setAdReason(null)}
                    onReward={completeAdReward}
                />
            )}
        </div>
    );
}
