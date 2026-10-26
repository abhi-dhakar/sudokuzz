import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CategoryLayout from '@/components/CategoryLayout';
import { CATEGORIES, isCategory } from '@/lib/i18n/config';
import { buildCategoryMetadata } from '@/lib/i18n/metadata';

export function generateStaticParams() {
    return CATEGORIES.map((category) => ({ category }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
    const { category } = await params;
    if (!isCategory(category)) return {};
    return buildCategoryMetadata('ja', category);
}

export default async function JapaneseCategoryPage({ params }: { params: Promise<{ category: string }> }) {
    const { category } = await params;
    if (!isCategory(category)) notFound();
    return <CategoryLayout locale="ja" category={category} />;
}
