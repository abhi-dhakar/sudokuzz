import type { Metadata } from 'next';
import CategoryLayout from '@/components/CategoryLayout';
import { buildHomeMetadata } from '@/lib/i18n/metadata';

export const metadata: Metadata = buildHomeMetadata('es');

export default function SpanishHomePage() {
    return <CategoryLayout locale="es" category="classic" isHome />;
}
