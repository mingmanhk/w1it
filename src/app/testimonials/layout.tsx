import type { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';

export const metadata: Metadata = generateSEO({
  title: 'Client Testimonials',
  description:
    'Client feedback and documented results from W1IT Solutions projects: websites, network security, backups, cloud migration and IT support.',
  canonical: '/testimonials',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
