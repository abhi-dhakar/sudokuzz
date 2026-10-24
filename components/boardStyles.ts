/* Tailwind class builders for the board grid and every cell state.
   Complete utility literals are kept in static maps/branches so the
   Tailwind source scanner can discover every class. */

export type BoardStyle = 'classic' | 'rounded' | 'minimal' | 'bold' | 'paper';
export const BOARD_STYLES: BoardStyle[] = ['classic', 'rounded', 'minimal', 'bold', 'paper'];

type Border = 'none' | 'soft' | 'hard';

export interface CellStyleOptions {
    style: BoardStyle;
    right: Border;
    bottom: Border;
    given: boolean;
    wrong: boolean;
    sel: boolean;
    peer: boolean;
    same: boolean;
    diag: boolean;
    windoku: boolean;
    cage?: { top: boolean; bottom: boolean; left: boolean; right: boolean };
    samurai?: boolean;
}

const CAGE_TOP = 'tw:border-t-[2px_dashed_rgba(255,180,70,0.7)]!';
const CAGE_BOTTOM = 'tw:border-b-[2px_dashed_rgba(255,180,70,0.7)]!';
const CAGE_LEFT = 'tw:border-l-[2px_dashed_rgba(255,180,70,0.7)]!';
const CAGE_RIGHT = 'tw:border-r-[2px_dashed_rgba(255,180,70,0.7)]!';

const MOBILE_SOFT_R = 'tw:max-[720px]:border-r-[color-mix(in_srgb,var(--accent)_32%,var(--line-soft))]';
const MOBILE_SOFT_B = 'tw:max-[720px]:border-b-[color-mix(in_srgb,var(--accent)_32%,var(--line-soft))]';

function sideBorder(side: 'r' | 'b', kind: Border, style: BoardStyle): string {
    if (kind === 'none') return side === 'r' ? 'tw:border-r-0' : 'tw:border-b-0';
    if (kind === 'soft') {
        return side === 'r'
            ? `tw:border-r tw:border-r-(--line-soft) ${MOBILE_SOFT_R}`
            : `tw:border-b tw:border-b-(--line-soft) ${MOBILE_SOFT_B}`;
    }
    if (side === 'r') {
        const width = style === 'minimal'
            ? 'tw:border-r tw:border-r-(--line-hard)'
            : style === 'bold'
                ? 'tw:border-r-[3px] tw:border-r-(--line-hard)'
                : 'tw:border-r-2 tw:border-r-(--line-hard)';
        return `${width} tw:max-[720px]:border-r-(--accent)`;
    }
    const width = style === 'minimal'
        ? 'tw:border-b tw:border-b-(--line-hard)'
        : style === 'bold'
            ? 'tw:border-b-[3px] tw:border-b-(--line-hard)'
            : 'tw:border-b-2 tw:border-b-(--line-hard)';
    return `${width} tw:max-[720px]:border-b-(--accent)`;
}

function backgroundClasses(o: CellStyleOptions): string {
    if (o.style === 'paper') {
        if (o.wrong) return 'tw:bg-[rgba(200,60,60,0.2)]';
        if (o.sel) return 'tw:bg-[rgba(255,180,70,0.3)] tw:shadow-[inset_0_0_0_2px_rgba(150,100,30,0.5)]';
        if (o.same) return 'tw:bg-[rgba(100,70,20,0.14)]';
        if (o.peer) return 'tw:bg-[rgba(100,70,20,0.06)]';
        return 'tw:bg-transparent';
    }
    if (o.wrong) return 'tw:bg-(--cell-wrong)';
    if (o.sel) return 'tw:bg-(--cell-sel) tw:shadow-[inset_0_0_0_2px_var(--sel-ring)] tw:max-[720px]:shadow-[inset_0_0_0_2px_var(--accent)]';
    if (o.same) return 'tw:bg-(--cell-same)';
    if (o.peer) return 'tw:bg-(--cell-peer)';
    if (o.diag) return 'tw:bg-[rgba(139,107,255,0.18)]';
    if (o.windoku) return 'tw:bg-[rgba(46,207,139,0.13)]';
    return 'tw:bg-(--cell-bg)';
}

export function cellClasses(o: CellStyleOptions): string {
    const classes = [
        'cell',
        'tw:relative tw:grid tw:min-w-0 tw:min-h-0 tw:place-items-center tw:cursor-pointer tw:leading-none',
        'tw:transition-[background_.12s_ease,border-radius_.3s_ease]',
        'tw:hover:brightness-[1.15]',
        backgroundClasses(o)
    ];

    // Rounded board style gives the cells soft corners (selection is rounder).
    if (o.style === 'rounded') classes.push(o.sel ? 'tw:rounded-[6px]' : 'tw:rounded-[4px]');
    else classes.push('tw:rounded-none');

    // Killer cage dashed edges win over the regular grid line on that side.
    if (o.cage?.top) classes.push(CAGE_TOP);
    if (o.cage?.bottom) classes.push(CAGE_BOTTOM);
    else classes.push(sideBorder('b', o.bottom, o.style));
    if (o.cage?.left) classes.push(CAGE_LEFT);
    if (o.cage?.right) classes.push(CAGE_RIGHT);
    else classes.push(sideBorder('r', o.right, o.style));

    if (o.given) classes.push('given');
    if (o.wrong) classes.push('wrong');
    if (o.peer) classes.push('peer');
    if (o.same) classes.push('same');
    if (o.sel) classes.push('sel');
    return classes.join(' ');
}

export function valClasses(o: { given: boolean; wrong: boolean; style: BoardStyle; samurai?: boolean }): string {
    const size = o.samurai ? 'tw:text-[0.55em]' : 'tw:text-[0.62em] tw:max-[720px]:text-[0.68em]';
    if (o.style === 'paper') {
        if (o.wrong) return `val tw:pointer-events-none tw:font-semibold tw:font-serif ${size} tw:text-[#a02020]`;
        if (o.given) return `val given tw:pointer-events-none tw:font-bold tw:font-serif ${size} tw:text-[#1a1208]`;
        return `val tw:pointer-events-none tw:font-semibold tw:font-serif ${size} tw:text-[#4a3520]`;
    }
    if (o.wrong) return `val tw:pointer-events-none tw:font-semibold ${size} tw:text-(--danger)`;
    if (o.given) return `val given tw:pointer-events-none tw:font-bold ${size} tw:text-(--given-color)`;
    return `val tw:pointer-events-none tw:font-semibold ${size} tw:text-(--val-color)`;
}

export function notesContainerClasses(): string {
    return 'notes tw:pointer-events-none tw:absolute tw:inset-[6%] tw:grid tw:place-items-center tw:[grid-template-columns:repeat(var(--nb),1fr)]';
}

export function notesSpanClasses(samurai?: boolean): string {
    return samurai
        ? 'tw:font-semibold tw:text-[0.18em] tw:text-(--note)'
        : 'tw:font-semibold tw:text-[0.22em] tw:text-(--note)';
}

export function killerSumClasses(samurai?: boolean): string {
    return `killer-sum tw:pointer-events-none tw:absolute tw:top-px tw:left-0.5 tw:z-[2] tw:leading-none tw:font-bold tw:text-(--killer) ${samurai ? 'tw:text-[0.22em]' : 'tw:text-[0.28em]'}`;
}

export function shuffleGlyphClasses(o: { peer: boolean; sel: boolean; given: boolean; style: BoardStyle; samurai?: boolean }): string {
    const size = o.samurai ? 'tw:text-[0.55em]' : 'tw:text-[0.62em]';
    const base = 'puzzle-shuffle-glyph tw:pointer-events-none tw:absolute tw:inset-px tw:z-[4] tw:grid tw:select-none tw:place-items-center tw:tabular-nums tw:font-semibold';
    if (o.style === 'paper') {
        return `${base} ${size} tw:bg-[#f5efe0] tw:font-serif tw:text-[#4a3520]`;
    }
    if (o.sel) return `${base} ${size} tw:bg-(--cell-sel) tw:text-(--given-color)`;
    if (o.peer) return `${base} ${size} tw:bg-(--cell-peer) tw:text-(--val-color)`;
    return `${base} ${size} tw:bg-(--cell-bg) tw:text-(--val-color) tw:[text-shadow:0_0_14px_color-mix(in_srgb,var(--accent)_35%,transparent)]`;
}

/* Board container per chosen board style. */
export function boardGridClasses(style: BoardStyle): string {
    const base = 'board tw:grid tw:size-full tw:overflow-hidden tw:select-none tw:border-(--line-hard) tw:transition-[border-radius_.3s,border-width_.3s,background_.3s] tw:[grid-template-columns:repeat(var(--n),1fr)] tw:[grid-template-rows:repeat(var(--n),1fr)]';
    const radius: Record<BoardStyle, string> = {
        classic: 'tw:rounded-[12px] tw:border-[3px]',
        rounded: 'tw:rounded-[20px] tw:border-[3px]',
        minimal: 'tw:rounded-[6px] tw:border',
        bold: 'tw:rounded-[10px] tw:border-[4px]',
        paper: 'tw:rounded-[4px] tw:border-2 tw:border-[#a88550] tw:bg-[#f5efe0] tw:shadow-[0_10px_40px_rgba(0,0,0,0.35),inset_0_0_40px_rgba(100,70,20,0.08)]'
    };
    const themeBg = style === 'paper' ? '' : 'tw:bg-(--board-bg) tw:shadow-[0_30px_70px_rgba(0,0,0,0.55),inset_0_0_0_1px_rgba(255,255,255,0.05)]';
    const mobile = 'tw:max-[720px]:rounded-2xl tw:max-[720px]:border-(--accent) tw:max-[720px]:shadow-[0_18px_44px_rgba(0,0,0,0.38),0_0_18px_color-mix(in_srgb,var(--accent)_24%,transparent)]';
    return `${base} ${radius[style]} ${themeBg} ${mobile}`;
}
