import type { Metadata } from 'next';
import CategoryLayout from '@/components/CategoryLayout';
import { buildHomeMetadata } from '@/lib/i18n/metadata';

export const metadata: Metadata = buildHomeMetadata('de');

export default function GermanHomePage() {
    return <CategoryLayout locale="de" category="classic" isHome />;
}
