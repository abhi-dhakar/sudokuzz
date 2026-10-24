'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTheme, THEMES, THEME_PREVIEWS, THEME_LABELS } from './ThemeContext';
export type Category = 'classic' | 'killer' | 'diagonal' | 'alphabet' | 'windoku' | 'samurai';
export const CATEGORIES: { id: Category; label: string }[] = [
 { id: 'classic', label: 'Classic' }, { id: 'killer', label: 'Killer' },
 { id: 'diagonal', label: 'Diagonal' }, { id: 'alphabet', label: 'Alphabet' },
 { id: 'windoku', label: 'Windoku' }, { id: 'samurai', label: 'Samurai' }
];
export function Navbar({ category }: { category: Category }) {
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
 return <nav className="navbar" aria-label="Main navigation">
   <Link href="/" className="nav-logo" aria-label="Sudokuzz home"><img className="logo-mini" src="/logo.png" alt="" /><b>Sudokuzz</b></Link>
   <div className="nav-cats">{CATEGORIES.map(c => <Link key={c.id} href={`/${c.id}`} className={`nav-cat${category === c.id ? ' on' : ''}`} aria-current={category === c.id ? 'page' : undefined}>{c.label}</Link>)}</div>
   <div className="nav-right">
     <button className="btn-icon" title={full || expanded ? 'Exit fullscreen' : 'Fullscreen'} aria-label="Toggle fullscreen" onClick={toggleFullscreen}>
       <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={full || expanded ? 'M3 8h5V3m8 0v5h5M3 16h5v5m8 0v-5h5' : 'M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5'} /></svg>
     </button>
     <button className="btn-icon mobile-settings" title="Settings" aria-label="Open settings" onClick={() => window.dispatchEvent(new Event('sudokuzz:open-settings'))}>
       <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
     </button>
     <div className="theme-circles" role="group" aria-label="Choose game theme">{THEMES.map(t => <button key={t} className={`theme-circle${theme === t ? ' active' : ''}`} title={THEME_LABELS[t]} aria-label={`${THEME_LABELS[t]} theme`} aria-pressed={theme === t} style={{ background: `linear-gradient(135deg, ${THEME_PREVIEWS[t]})` }} onClick={() => setTheme(t)} />)}</div>
   </div>
 </nav>;
}
