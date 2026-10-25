'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTheme, THEMES, THEME_PREVIEWS, THEME_LABELS } from './ThemeContext';
import { FOCUS_RING, ACCENT_SURFACE, GRADIENT_TEXT } from './uiClasses';
export type Category = 'classic' | 'killer' | 'diagonal' | 'alphabet' | 'windoku' | 'samurai';
export const CATEGORIES: { id: Category; label: string }[] = [
 { id: 'classic', label: 'Classic' }, { id: 'killer', label: 'Killer' },
 { id: 'diagonal', label: 'Diagonal' }, { id: 'alphabet', label: 'Alphabet' },
 { id: 'windoku', label: 'Windoku' }, { id: 'samurai', label: 'Samurai' }
];
export function Navbar({ category, onSelectCategory }: { category: Category; onSelectCategory?: (category: Category) => void }) {
 const router = useRouter();
 const { theme, setTheme } = useTheme();
 const [expanded, setExpanded] = useState(false);
 const [full, setFull] = useState(false);
 useEffect(() => { const update = () => setFull(!!document.fullscreenElement); document.addEventListener('fullscreenchange', update); return () => document.removeEventListener('fullscreenchange', update); }, []);
 const toggleFullscreen = async () => {
   const shell = document.querySelector('.game-shell') as HTMLElement;
   try { if (document.fullscreenElement) await document.exitFullscreen(); else if (shell.requestFullscreen) await shell.requestFullscreen(); else setExpanded(!expanded); }
   catch { setExpanded(!expanded); }
 };
 useEffect(() => { document.querySelector('.game-shell')?.classList.toggle('expanded', expanded); return () => { document.querySelector('.game-shell')?.classList.remove('expanded'); }; }, [expanded]);
 useEffect(() => { const close = (e: KeyboardEvent) => { if (e.key === 'Escape') setExpanded(false); }; document.addEventListener('keydown', close); return () => document.removeEventListener('keydown', close); }, []);

 useEffect(() => {
   CATEGORIES.forEach(c => {
     try { router.prefetch(`/${c.id}`); } catch {}
   });
   try { router.prefetch('/'); } catch {}
 }, [router]);

 const iconBtn = 'btn-icon tw:grid tw:size-8 tw:place-items-center tw:rounded-lg tw:border tw:border-(--stroke) tw:bg-(--glass) tw:text-(--text) tw:leading-none tw:transition-[.15s] tw:hover:border-(--accent) tw:hover:bg-white/[.12] tw:max-[720px]:hidden';
 const navCat = (on: boolean) => `nav-cat ${FOCUS_RING} tw:cursor-pointer tw:whitespace-nowrap tw:rounded-lg tw:border tw:border-transparent tw:px-[13px] tw:py-1.5 tw:text-[15px] tw:font-semibold tw:tracking-[.8px] tw:text-(--text) tw:no-underline tw:transition-[.15s] tw:min-[721px]:max-[1080px]:px-[7px] tw:min-[721px]:max-[1080px]:text-xs tw:min-[721px]:max-[1080px]:tracking-normal tw:max-[720px]:px-2.5 tw:max-[720px]:text-[11px] ${on ? `on ${ACCENT_SURFACE} tw:text-white tw:opacity-100` : 'tw:opacity-70 tw:hover:bg-white/[.06] tw:hover:opacity-100'}`;

 const handleCatClick = (cat: Category) => {
   onSelectCategory?.(cat);
   window.dispatchEvent(new CustomEvent('sudokuzz:select-category', { detail: cat }));
 };

 return <nav className="navbar tw:sticky tw:top-0 tw:z-30 tw:flex tw:h-(--navh) tw:items-center tw:gap-[18px] tw:border-b tw:border-(--panel-border) tw:bg-(--panel-bg) tw:px-4 tw:shadow-[0_4px_20px_rgba(0,0,0,0.3)] tw:backdrop-blur-[10px] tw:min-[721px]:max-[1080px]:gap-2.5 tw:min-[721px]:max-[1080px]:px-2.5 tw:max-[720px]:gap-3 tw:max-[720px]:rounded-t-[18px] tw:max-[720px]:border tw:max-[720px]:px-3.5" aria-label="Main navigation">
   <Link href="/" scroll={false} prefetch={true} onClick={() => handleCatClick('classic')} className={`nav-logo group tw:group ${FOCUS_RING} tw:flex tw:items-center tw:gap-[9px] tw:no-underline tw:max-[720px]:gap-2.5`} aria-label="Sudokuzz home">
     <img className="logo-mini tw:size-[26px] tw:rounded-lg tw:object-contain tw:transition-transform tw:duration-300 tw:ease-out tw:group-hover:rotate-90 tw:group-focus-visible:rotate-90 tw:max-[720px]:size-[34px] tw:max-[720px]:rounded-[11px] tw:max-[720px]:bg-(--accent)" src="/logo.png" alt="" />
     <b className={`${GRADIENT_TEXT} tw:text-xl tw:tracking-[.4px] tw:max-[720px]:bg-none tw:max-[720px]:text-(--text) tw:max-[720px]:text-xl tw:max-[720px]:tracking-[-.3px]`}>Sudokuzz</b>
   </Link>
   <div className="nav-cats tw:flex tw:flex-1 tw:justify-center tw:gap-1 tw:max-[720px]:hidden">
     {CATEGORIES.map(c => (
       <Link
         key={c.id}
         href={`/${c.id}`}
         scroll={false}
         prefetch={true}
         className={navCat(category === c.id)}
         aria-current={category === c.id ? 'page' : undefined}
         onClick={() => handleCatClick(c.id)}
       >
         {c.label}
       </Link>
     ))}
   </div>
   <div className="nav-right tw:ml-auto tw:flex tw:flex-none tw:items-center tw:gap-2.5 tw:max-[720px]:gap-2">
     <button className={`${iconBtn} ${FOCUS_RING}`} title={full || expanded ? 'Exit fullscreen' : 'Fullscreen'} aria-label="Toggle fullscreen" onClick={toggleFullscreen}>
       <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={full || expanded ? 'M3 8h5V3m8 0v5h5M3 16h5v5m8 0v-5h5' : 'M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5'} /></svg>
     </button>
     <button className={`btn-icon mobile-settings ${FOCUS_RING} tw:grid tw:size-8 tw:place-items-center tw:rounded-lg tw:border tw:border-(--stroke) tw:bg-(--glass) tw:text-(--text) tw:leading-none tw:transition-[.15s] tw:hover:border-(--accent) tw:hover:bg-white/[.12] tw:max-[720px]:size-[38px] tw:max-[720px]:rounded-xl`} title="Settings" aria-label="Open settings" onClick={() => window.dispatchEvent(new Event('sudokuzz:open-settings'))}>
       <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
     </button>
     <div className="theme-circles tw:flex tw:gap-[7px] tw:min-[721px]:max-[1080px]:gap-[5px] tw:max-[720px]:hidden" role="group" aria-label="Choose game theme">{THEMES.map(t => <button key={t} className={`theme-circle ${FOCUS_RING} tw:size-[22px] tw:cursor-pointer tw:rounded-full tw:border-0 tw:shadow-[0_2px_8px_rgba(0,0,0,0.5)] tw:transition-[.15s] tw:min-[721px]:max-[1080px]:size-[18px] tw:max-[720px]:size-[19px] ${theme === t ? 'active tw:scale-[1.08] tw:outline tw:outline-2 tw:outline-(--text)' : ''}`} title={THEME_LABELS[t]} aria-label={`${THEME_LABELS[t]} theme`} aria-pressed={theme === t} style={{ background: `linear-gradient(135deg, ${THEME_PREVIEWS[t]})` }} onClick={() => setTheme(t)} />)}</div>
   </div>
 </nav>;
}
