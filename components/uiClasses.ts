/* Shared Tailwind utility strings. Full literals live here so the
   Tailwind source scanner still discovers every utility. */

export const FOCUS_RING = 'tw:focus-visible:outline-2 tw:focus-visible:outline-(--accent) tw:focus-visible:outline-offset-[3px]';

export const GRADIENT_TEXT = 'tw:bg-linear-to-r tw:from-(--accent) tw:to-(--accent-2) tw:bg-clip-text tw:text-transparent';

export const GRADIENT_SURFACE = 'tw:bg-linear-to-br tw:from-(--accent) tw:to-(--accent-2)';
