import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { buildLegalMetadata } from '@/lib/i18n/metadata';

export const metadata: Metadata = buildLegalMetadata('es', 'about');

export default function AboutPage() {
    return <LegalPage locale="es" page="about" />;
}
