'use client';

import { useTheme } from './ThemeContext';
import { Navbar } from './Navbar';
import Hero, { type Category } from './Hero';

/** Navbar + live game. The theme itself is applied site-wide via <html data-theme> (see ThemeContext/globals.css); the theme-* class is kept as a hook. */
export default function GameSurface({ category }: { category: Category }) {
    const { theme } = useTheme();
    return <div id="gameplay" className={`game-shell theme-${theme}`}>
        <Navbar category={category} />
        <Hero category={category} />
    </div>;
}
