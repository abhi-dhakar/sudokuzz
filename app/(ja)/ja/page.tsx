import type { Metadata } from 'next';
import CategoryLayout from '@/components/CategoryLayout';
import { buildHomeMetadata } from '@/lib/i18n/metadata';

export const metadata: Metadata = buildHomeMetadata('ja');

export default function JapaneseHomePage() {
    return <CategoryLayout locale="ja" category="classic" isHome />;
}
