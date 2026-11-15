import type { Metadata } from 'next';
import { generateSEO, generateServiceSchema } from '@/lib/seo';
import ITConsultingContent from './ITConsultingContent';

export const metadata: Metadata = generateSEO({
  title: 'IT Consulting Services Seattle - Strategic Technology Planning',
  description:
    'Expert IT consulting in Seattle: technology strategy, network architecture, security compliance, and bilingual technical writing. Remote and local.',
  keywords: [
    'IT consulting Seattle',
    'technology strategy Seattle',
    'network architecture consulting',
    'IT process optimization',
    'security compliance consulting',
    'bilingual technical writing',
    'cross-cultural IT communication',
    'Seattle IT consultant',
    'technology roadmapping',
    'IT infrastructure consulting',
    'cloud architecture consulting',
  ],
  canonical: '/it-consulting',
  openGraph: {
    title: 'IT Consulting Services Seattle | w1IT',
    description:
      'Smart IT consulting with clear strategies for secure, scalable growth. Bilingual support available.',
    type: 'website',
  },
});

export default function ITConsulting() {
  // A page-level LocalBusiness entity used to be emitted here too, with a
  // different name/city than the sitewide schema in layout.tsx — that gave
  // Google two conflicting business identities. Only the Service schema
  // belongs on this page now.
  const serviceSchema = generateServiceSchema({
    name: 'IT Consulting Services',
    description:
      'Strategic IT consulting for businesses including technology strategy, network architecture, security compliance, and process optimization with clear, actionable recommendations.',
    provider: {
      name: 'w1IT',
      url: 'https://w1it.com',
    },
    areaServed: ['Seattle', 'Bellevue', 'Issaquah', 'Snoqualmie', 'Redmond', 'Tacoma', 'Greater King County', 'Remote Worldwide'],
    serviceType: 'IT Consulting',
  });

  return (
    <>
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema),
        }}
      />
      <ITConsultingContent />
    </>
  );
}
