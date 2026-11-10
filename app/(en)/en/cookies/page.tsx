import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { buildLegalMetadata } from '@/lib/i18n/metadata';

export const metadata: Metadata = buildLegalMetadata('en', 'cookies', { alias: true });

export default function CookiesPage() {
    return <LegalPage locale="en" page="cookies" />;
}
