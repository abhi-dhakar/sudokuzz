import type { CSSProperties } from 'react';
import type { DiagramMode } from '@/lib/learning-content';
import solutions from '@/lib/variant-solutions.json';

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const classic = range(81).map(i => {
    const row = Math.floor(i / 9), col = i % 9;
    return (3 * (row % 3) + Math.floor(row / 3) + col) % 9 + 1;
});
const rowCells = (r: number) => range(9).map(c => r * 9 + c);
const colCells = (c: number) => range(9).map(r => r * 9 + c);
const boxCells = (r: number, c: number) => range(3).flatMap(dr => range(3).map(dc => (r + dr) * 9 + c + dc));
const mainDiagonal = range(9).map(i => i * 9 + i);
const antiDiagonal = range(9).map(i => i * 9 + 8 - i);
const windows = [boxCells(1, 1), boxCells(1, 5), boxCells(5, 1), boxCells(5, 5)];

type Props = { mode: DiagramMode; caption: string; legend: string; number: number; reversed?: boolean };

function SingleGrid({ mode }: { mode: DiagramMode }) {
    const alphabet = mode.startsWith('letters');
    const diagonal = mode.includes('diagonal');
    const windoku = mode.includes('window');
    const solution = diagonal ? solutions['diagonal-9'] : windoku ? solutions['windoku-9'] : classic;
    let primary: number[] = [], secondary: number[] = [], cage: number[] = [];
    let focus = 40, sum = 0;
    switch (mode) {
        case 'row': case 'letters-row': primary = rowCells(0); focus = 4; break;
        case 'column': case 'letters-column': primary = colCells(4); break;
        case 'box': case 'samurai-local': primary = boxCells(3, 3); break;
        case 'letters-box': primary = boxCells(0, 0); focus = 10; break;
        case 'cage': primary = cage = [0, 1]; focus = 1; sum = 3; break;
        case 'cage-combinations': primary = cage = [20, 21]; focus = 21; sum = 10; break;
        case 'cage-peers': cage = [0, 1]; primary = rowCells(0); secondary = boxCells(0, 0); focus = 1; sum = 3; break;
        case 'diagonal': primary = mainDiagonal; break;
        case 'anti-diagonal': primary = antiDiagonal; break;
        case 'diagonal-peers': primary = mainDiagonal; secondary = antiDiagonal; break;
        case 'windows': primary = windows.flat(); focus = 20; break;
        case 'window': primary = windows[0]; focus = 20; break;
        case 'window-peers': primary = windows[0]; secondary = [...rowCells(2), ...colCells(2), ...boxCells(0, 0)]; focus = 20; break;
    }
    const highlighted = new Set(primary), supporting = new Set(secondary), cageSet = new Set(cage);
    return <div className={`learn-board tw:grid tw:aspect-square tw:grid-cols-9 tw:overflow-hidden tw:rounded-[10px] tw:border-2 tw:border-solid tw:border-(--line-hard) tw:bg-(--board-bg) ${cage.length ? ' learn-board--killer' : ''}`} aria-hidden="true">
        {range(81).map(i => {
            const row = Math.floor(i / 9), col = i % 9;
            const show = highlighted.has(i) || cageSet.has(i) || i === focus || (i * 17 + 5) % 13 < 4;
            const cageStyle: CSSProperties = cageSet.has(i) ? {
                borderTop: !cageSet.has(i - 9) ? '2px dashed var(--killer)' : undefined,
                borderBottom: !cageSet.has(i + 9) ? '2px dashed var(--killer)' : undefined,
                borderLeft: !cageSet.has(i - 1) || col === 0 ? '2px dashed var(--killer)' : undefined,
                borderRight: !cageSet.has(i + 1) || col === 8 ? '2px dashed var(--killer)' : undefined,
            } : {};
            const colors = i === focus ? 'learn-cell--focus tw:bg-(--cell-sel) tw:font-bold tw:text-white tw:shadow-[inset_0_0_0_2px_var(--sel-ring)]'
                : cageSet.has(i) ? 'learn-cell--cage tw:bg-(--cell-same) tw:text-(--killer)'
                : highlighted.has(i) ? 'learn-cell--highlight tw:bg-(--cell-same) tw:text-(--given-color)'
                : supporting.has(i) ? 'learn-cell--support tw:bg-(--cell-peer) tw:text-(--muted)'
                : 'tw:bg-(--cell-bg) tw:text-(--muted)';
            const right = col === 8 ? 'tw:border-r-0' : col % 3 === 2 ? 'learn-cell--right tw:border-r-2 tw:border-r-(--line-hard)' : 'tw:border-r tw:border-r-(--line-soft)';
            const bottom = row === 8 ? 'tw:border-b-0' : row % 3 === 2 ? 'learn-cell--bottom tw:border-b-2 tw:border-b-(--line-hard)' : 'tw:border-b tw:border-b-(--line-soft)';
            const cls = `learn-cell tw:relative tw:grid tw:min-w-0 tw:place-items-center tw:border-solid tw:text-lg tw:leading-none tw:sm:text-[clamp(15px,1.75vw,21px)] ${colors} ${right} ${bottom}`;
            return <span key={i} className={cls} style={cageStyle}>
                {i === cage[0] && <small className="learn-cage-sum tw:absolute tw:top-0.5 tw:left-0.5 tw:text-[8px] tw:font-semibold tw:text-(--killer)">{sum}</small>}
                {show ? alphabet ? 'ABCDEFGHI'[solution[i] - 1] : solution[i] : ''}
            </span>;
        })}
    </div>;
}

function SamuraiGrid({ mode }: { mode: DiagramMode }) {
    const offsets = [[0, 0], [0, 12], [12, 0], [12, 12], [6, 6]];
    // Relabel each corner's solution so its shared box agrees with the center.
    const grids = offsets.map((offset, gi) => {
        if (gi === 4) return classic;
        const mapping = new Map<number, number>();
        for (let i = 0; i < 81; i++) {
            const r = offset[0] + Math.floor(i / 9) - 6, c = offset[1] + i % 9 - 6;
            if (r >= 0 && r < 9 && c >= 0 && c < 9) mapping.set(classic[i], classic[r * 9 + c]);
        }
        return classic.map(v => mapping.get(v)!);
    });
    return <div className="learn-samurai tw:grid tw:aspect-square tw:grid-cols-[repeat(21,minmax(0,1fr))] tw:grid-rows-[repeat(21,minmax(0,1fr))]" aria-hidden="true">
        {range(441).map(i => {
            const row = Math.floor(i / 21), col = i % 21;
            const memberships = offsets.flatMap(([r, c], gi) => row >= r && row < r + 9 && col >= c && col < c + 9 ? [gi] : []);
            if (!memberships.length) return <span key={i} className="learn-samurai-gap" />;
            const gi = memberships[0], local = (row - offsets[gi][0]) * 9 + col - offsets[gi][1];
            const shared = memberships.length === 2;
            const center = memberships.includes(4);
            const focus = row === 6 && col === 6;
            const show = focus || shared || (i * 11) % 17 < 6;
            const colors = focus ? 'learn-cell--focus tw:bg-(--cell-sel) tw:text-white tw:shadow-[inset_0_0_0_2px_var(--sel-ring)]'
                : shared ? 'learn-cell--shared tw:bg-(--cell-same) tw:text-(--given-color)'
                : mode === 'samurai-layout' && center ? 'learn-cell--highlight tw:bg-(--cell-same) tw:text-(--given-color)'
                : 'tw:bg-(--cell-bg) tw:text-(--muted)';
            const right = col % 3 === 2 ? 'learn-cell--right tw:border-r-2 tw:border-r-(--line-hard)' : '';
            const bottom = row % 3 === 2 ? 'learn-cell--bottom tw:border-b-2 tw:border-b-(--line-hard)' : '';
            const cls = `learn-samurai-cell tw:grid tw:min-w-0 tw:place-items-center tw:border tw:border-solid tw:border-(--panel-border) tw:text-[8px] tw:leading-none tw:sm:text-[9px] ${colors} ${right} ${bottom}`;
            return <span className={cls} key={i}>{show ? grids[gi][local] : ''}</span>;
        })}
    </div>;
}

/** Static, server-rendered explanation boards; never coupled to the live puzzle.
    Only the board illustration itself is shown — no surrounding card, header,
    legend or caption text. The legend/caption live on as the aria-label so
    the illustration stays accessible to screen readers. */
export default function TeachingBoard({ mode, caption, legend, reversed = false }: Props) {
    const samurai = mode === 'samurai-layout' || mode === 'samurai-overlap';
    return <figure className={`lesson-figure tw:m-0 tw:min-w-0 ${reversed ? ' tw:sm:order-1' : ''}`}>
        <div className="lesson-diagram tw:mx-auto tw:w-full tw:max-w-[330px]" role="img" aria-label={`${legend}. ${caption}`}>
            {samurai ? <SamuraiGrid mode={mode} /> : <SingleGrid mode={mode} />}
        </div>
    </figure>;
}
