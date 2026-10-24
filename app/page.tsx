import type { Metadata } from 'next';
import CategoryLayout from '@/components/CategoryLayout';

export const metadata: Metadata = {
    title: 'Play Sudoku Online — Rules, Tips & Illustrated Guides | Sudokuzz',
    description: 'Play six Sudoku variants online. Learn Classic, Killer, Diagonal, Alphabet, Windoku, and Samurai Sudoku with highlighted boards, rules, tips, facts, and FAQs.',
    openGraph: { title: 'Play Sudoku Online | Sudokuzz', description: 'Six ways to play. Illustrated rules, clear examples, and a fresh perspective on Sudoku.', type: 'website' },
};

// Homepage: Classic category selected by default
export default function HomePage() {
    return <CategoryLayout category="classic" isHome />;
}
