import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { buildLegalMetadata } from '@/lib/i18n/metadata';

export const metadata: Metadata = buildLegalMetadata('fr', 'cookies');
export default function CookiePolicyPage() { return <LegalPage locale="fr" page="cookies" />; }
