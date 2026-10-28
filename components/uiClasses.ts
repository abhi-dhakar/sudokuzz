/* Shared Tailwind utility strings. Full literals live here so the
   Tailwind source scanner still discovers every utility. */

export const FOCUS_RING = 'tw:focus-visible:outline-2 tw:focus-visible:outline-(--focus-ring) tw:focus-visible:outline-offset-[3px]';

export const GRADIENT_TEXT = 'gradient-text';

/* Buttons and active states use a SOLID accent color, never a gradient. */
export const ACCENT_SURFACE = 'tw:bg-(--accent)';
