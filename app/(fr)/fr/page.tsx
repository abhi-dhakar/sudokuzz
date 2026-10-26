import type { Metadata } from 'next';
import CategoryLayout from '@/components/CategoryLayout';
import { buildHomeMetadata } from '@/lib/i18n/metadata';

export const metadata: Metadata = buildHomeMetadata('fr');

export default function FrenchHomePage() {
    return <CategoryLayout locale="fr" category="classic" isHome />;
}
