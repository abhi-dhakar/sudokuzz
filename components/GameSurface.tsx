'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useTheme } from './ThemeContext';
import { Navbar } from './Navbar';
import Hero, { type Category } from './Hero';
import { CATEGORIES, categoryFromPath, isLegalPage, parsePath } from '@/lib/i18n/config';

/**
 * Navbar + live game, rendered ONCE from the shell (not per page) so the
 * puzzle survives navigation between categories and language variants that
 * share a document. The URL prefix picks the locale (`/de/killer`) and the
 * remaining path picks the puzzle variant; nothing is reset just because the
 * locale prefix changes within the same layout.
 */
export default function GameSurface() {
    const { theme } = useTheme();
    const pathname = usePathname();
    const previousPathname = useRef(pathname);

    const { path } = parsePath(pathname ?? '/');
    const parsedCategory = categoryFromPath(path);
    const isLegalRoute = isLegalPage(path.replace(/^\//, ''));
    // Information pages keep the shared navigation, but omit the playable hero.
    const isKnownRoute = parsedCategory !== null || isLegalRoute;
    const routeCategory: Category = parsedCategory ?? 'classic';
    const [selectedCategory, setSelectedCategory] = useState<Category>(routeCategory);

    // The game lives in the persistent shell, so Next.js has no new
    // page-level element to scroll into view when a category route changes.
    // Scroll explicitly to the top for every category navigation.
    useEffect(() => {
        if (previousPathname.current === pathname) return;
        previousPathname.current = pathname;
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        setSelectedCategory(routeCategory);
    }, [pathname, routeCategory]);

    // Listen to immediate category selections from any component (Navbar, PageContent, etc.)
    useEffect(() => {
        const onSelect = (e: Event) => {
            const cat = (e as CustomEvent<Category>).detail;
            if (cat && CATEGORIES.includes(cat)) {
                setSelectedCategory(cat);
                window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
            }
        };
        window.addEventListener('sudokuzz:select-category', onSelect);
        return () => window.removeEventListener('sudokuzz:select-category', onSelect);
    }, []);

    const handleSelectCategory = (cat: Category) => {
        setSelectedCategory(cat);
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    };

    // Unknown routes (e.g. 404) show no game, as before.
    if (!isKnownRoute) return null;

    return <div id="gameplay" className={`game-shell${isLegalRoute ? ' game-shell--nav-only' : ''} theme-${theme}`}>
        <Navbar category={selectedCategory} onSelectCategory={handleSelectCategory} />
        {!isLegalRoute && <Hero category={selectedCategory} />}
    </div>;
}
