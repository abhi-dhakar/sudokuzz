import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import { ROOT_VIEWPORT, buildRootMetadata } from '@/lib/i18n/metadata';

export const metadata: Metadata = buildRootMetadata('en');
export const viewport = ROOT_VIEWPORT;

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
    return <SiteShell locale="en">{children}</SiteShell>;
}
