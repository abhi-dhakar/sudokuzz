import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { buildLegalMetadata } from '@/lib/i18n/metadata';

export const metadata: Metadata = buildLegalMetadata('ja', 'privacy');

export default function PrivacyPage() {
    return <LegalPage locale="ja" page="privacy" />;
}
