'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useTheme } from './ThemeContext';
import { Navbar, CATEGORIES } from './Navbar';
import Hero, { type Category } from './Hero';

/**
 * Navbar + live game, rendered ONCE from the root layout (not per page).
 * Because the root layout never remounts on navigation, this surface —
 * navbar, sidebars, keypad, timer shell — stays mounted when the category
 * changes; only the route segment read here changes. Hero reacts to that
 * by regenerating just its board, instead of the whole hero being torn
 * down and rebuilt (previously each category page rendered its own
 * GameSurface, and `key={category}` forced a full remount).
 *
 * The theme itself is applied site-wide via <html data-theme>
 * (see ThemeContext/globals.css); the theme-* class is kept as a hook.
 */
export default function GameSurface() {
    const { theme } = useTheme();
    const pathname = usePathname();
    const previousPathname = useRef(pathname);

    const segment = pathname?.split('/')[1] ?? '';
    const isKnownRoute = pathname === '/' || CATEGORIES.some(c => c.id === segment);
    const routeCategory: Category = segment === '' ? 'classic' : (segment as Category);
    const [selectedCategory, setSelectedCategory] = useState<Category>(routeCategory);

    // The game lives in the persistent root layout, so Next.js has no new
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
            if (cat && CATEGORIES.some(c => c.id === cat)) {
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

    return <div id="gameplay" className={`game-shell theme-${theme}`}>
        <Navbar category={selectedCategory} onSelectCategory={handleSelectCategory} />
        <Hero category={selectedCategory} />
    </div>;
}
