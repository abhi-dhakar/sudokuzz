import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { buildLegalMetadata } from '@/lib/i18n/metadata';

export const metadata: Metadata = buildLegalMetadata('fr', 'contact');

export default function ContactPage() {
    return <LegalPage locale="fr" page="contact" />;
}
