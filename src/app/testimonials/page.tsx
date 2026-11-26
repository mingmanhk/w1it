import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { searchIndex } from '@/lib/searchIndex';

/**
 * W1IT Testimonials Page
 * Matches: W1IT Design System
 * Specs: Clean layout, W1IT colors, typography, spacing
 */

const testimonials = [
  {
    quote: "W1IT transformed our outdated website into a modern, professional platform that truly represents our company's legacy. They implemented advanced analytics, live chat support, and multilingual capabilities that have significantly improved our customer engagement.",
    author: 'Kam Ling Trading Team',
    role: 'International Trading Company',
    company: 'Kam Ling International Trading Co.',
    url: 'https://kamlingtrading.com',
    logo: '🌏',
    results: ['Modern website with SEO optimization', 'Integrated analytics and live chat support', 'Multilingual support for global customers'],
  },
];

const caseStudies = searchIndex.filter((e) => e.category === 'Case Study');

export default function TestimonialsPage() {
  return (
    <div className="bg-surface-0">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="absolute inset-0">
          <Image
            src="/images/brand/hero-graphic.webp"
            alt=""
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/60 to-navy/80" />
        </div>
        <div className="relative max-w-content mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-display text-white mb-6">
              Client Success Stories
            </h1>
            <p className="text-body-lg text-white/90 max-w-3xl mx-auto">
              Real stories from businesses we&apos;ve helped to succeed.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-surface-2">
        <div className="max-w-content mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-surface-0 rounded-card p-8 border-2 border-line"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-14 h-14 bg-[#3A81F7] rounded-card flex items-center justify-center text-2xl">
                    {testimonial.logo}
                  </div>
                  <div>
                    <h2 className="text-heading-md text-fg">
                      {testimonial.url ? (
                        <Link 
                          href={testimonial.url} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="hover:text-[#3A81F7] transition-colors"
                        >
                          {testimonial.company}
                        </Link>
                      ) : (
                        testimonial.company
                      )}
                    </h2>
                    <p className="text-caption text-fg-muted">
                      {testimonial.role || 'Technology Solutions'}
                    </p>
                  </div>
                </div>
                <blockquote className="text-body text-fg-muted leading-relaxed mb-6 italic">
                  &quot;{testimonial.quote}&quot;
                </blockquote>
                <div className="mb-6">
                  <h3 className="text-body font-bold text-fg mb-4">
                    Measurable Results:
                  </h3>
                  <ul className="space-y-3">
                    {testimonial.results.map((result, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <span className="inline-block w-1.5 h-1.5 bg-[#00A878] rounded-full mt-2 flex-shrink-0"></span>
                        <span className="text-body text-fg-muted">{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6 border-t border-line">
                  <div className="text-body font-bold text-fg">
                    {testimonial.author}
                  </div>
                  <div className="text-caption text-fg-muted">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results from our work: case studies. Previously this page held a
          single testimonial (~84 words) and Google crawled it without
          indexing it. The case studies below are the documented outcomes of
          real engagements, so they belong next to client feedback. */}
      <section className="py-16 md:py-24 bg-surface-0">
        <div className="max-w-content mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-[28px] font-bold text-fg mb-4">More Results From Our Work</h2>
            <p className="text-[17px] text-fg-muted leading-relaxed">
              Client feedback tells you how a project felt. Our case studies show what was
              actually done: the starting point, the decisions made along the way, and what
              changed afterwards. They cover network security, backups and disaster recovery,
              virtualization and cloud migration, private AI, IT documentation and day-to-day
              support for small businesses.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {caseStudies.map((c) => (
              <Link
                key={c.url}
                href={c.url}
                className="group block bg-surface-1 hover:bg-surface-2 border border-line rounded-lg p-5 transition-colors"
              >
                <h3 className="font-semibold text-fg mb-2 leading-snug">{c.title}</h3>
                <p className="text-sm text-fg-muted mb-3 leading-relaxed">{c.description}</p>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-[#2968D8] group-hover:gap-2 transition-all">
                  Read case study <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <p className="text-[17px] text-fg-muted mb-4">
              Worked with us? We would be glad to hear how it went.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-3 bg-[#2968D8] text-white font-medium rounded hover:bg-[#1f52ab] transition-colors"
            >
              Share Your Feedback
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
