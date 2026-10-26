import type { Metadata } from 'next';
import CategoryLayout from '@/components/CategoryLayout';
import { buildHomeMetadata } from '@/lib/i18n/metadata';

export const metadata: Metadata = buildHomeMetadata('en');

export default function EnglishHomePage() {
    return <CategoryLayout locale="en" category="classic" isHome />;
}
