import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { buildLegalMetadata } from '@/lib/i18n/metadata';

export const metadata: Metadata = buildLegalMetadata('en', 'privacy', { alias: true });

export default function PrivacyPage() {
    return <LegalPage locale="en" page="privacy" />;
}
