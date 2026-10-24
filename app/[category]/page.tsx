import { LEARNING_CONTENT } from '@/lib/learning-content';
import { notFound } from 'next/navigation';
import CategoryLayout from '@/components/CategoryLayout';
import type { Category } from '@/components/Hero';
const categories = ['classic', 'killer', 'diagonal', 'alphabet', 'windoku', 'samurai'];
export function generateStaticParams() { return categories.map(category => ({ category })); }
export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
 const { category } = await params;
 const data = LEARNING_CONTENT[category as Category];
 if (!data) return {};
 return { title: `${data.title} | Sudokuzz`, description: data.description, openGraph: { title: `${data.name} Sudoku — Play & Learn | Sudokuzz`, description: data.description, type: 'website' } };
}
export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
 const { category } = await params;
 if (!categories.includes(category)) notFound();
 return <CategoryLayout key={category} category={category as Category} />;
}
