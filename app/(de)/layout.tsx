import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import { ROOT_VIEWPORT, buildRootMetadata } from '@/lib/i18n/metadata';

export const metadata: Metadata = buildRootMetadata('de');
export const viewport = ROOT_VIEWPORT;

export default function GermanLayout({ children }: { children: React.ReactNode }) {
    return <SiteShell locale="de">{children}</SiteShell>;
}
