import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { buildLegalMetadata } from '@/lib/i18n/metadata';

export const metadata: Metadata = buildLegalMetadata('de', 'privacy');

export default function PrivacyPage() {
    return <LegalPage locale="de" page="privacy" />;
}
