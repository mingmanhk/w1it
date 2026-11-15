import { Metadata } from 'next';
import Link from 'next/link';
import Container from '@/components/Container';
import Button from '@/components/Button';
import { SearchX } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center">
      <Container>
        <div className="max-w-[640px] mx-auto text-center py-20">
          <div className="flex items-center justify-center w-16 h-16 bg-surface-2 rounded-full mx-auto mb-6">
            <SearchX className="w-8 h-8 text-fg-muted" aria-hidden="true" />
          </div>
          <h1 className="text-[32px] md:text-[42px] font-bold text-fg mb-4">
            Page Not Found
          </h1>
          <p className="text-[17px] text-fg-muted mb-8">
            The page you&apos;re looking for doesn&apos;t exist or may have moved. It
            might have been renamed, or the link you followed could be out of date.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/" variant="primary">
              Return to Homepage
            </Button>
            <Button href="/case-studies" variant="secondary">
              Browse Case Studies
            </Button>
          </div>
          <p className="text-[14px] text-fg-subtle mt-8">
            Looking for something specific?{' '}
            <Link href="/contact" className="text-[#2968D8] hover:underline">
              Contact us
            </Link>{' '}
            and we&apos;ll point you in the right direction.
          </p>
        </div>
      </Container>
    </div>
  );
}
