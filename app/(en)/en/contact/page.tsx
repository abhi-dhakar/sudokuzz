import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { buildLegalMetadata } from '@/lib/i18n/metadata';

export const metadata: Metadata = buildLegalMetadata('en', 'contact', { alias: true });

export default function ContactPage() {
    return <LegalPage locale="en" page="contact" />;
}
