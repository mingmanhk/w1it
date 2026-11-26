'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import type { Locale } from '@/lib/i18n/dictionary';

export type DeepDiveSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type DeepDiveLink = {
  href: string;
  title: string;
  blurb: string;
};

export type DeepDiveContent = {
  sections: DeepDiveSection[];
  faqHeading?: string;
  faqs?: { q: string; a: string }[];
  relatedHeading?: string;
  related?: DeepDiveLink[];
};

/**
 * Long-form, bilingual explanatory block added below the existing content of
 * pages that were too thin for Google to index ("Crawled - currently not
 * indexed"). Server render is English (matching LanguageProvider's default),
 * and the zh-TW copy is swapped in client-side like the rest of the site.
 */
export default function DeepDive({
  content,
  tone = 'light',
}: {
  content: Record<Locale, DeepDiveContent>;
  tone?: 'light' | 'muted';
}) {
  const { lang } = useLanguage();
  const c = content[lang] ?? content.en;

  return (
    <section className={`py-16 md:py-20 ${tone === 'muted' ? 'bg-surface-1' : 'bg-surface-0'}`}>
      <div className="max-w-3xl mx-auto px-6">
        {c.sections.map((s) => (
          <div key={s.heading} className="mb-12 last:mb-0">
            <h2 className="text-[28px] font-bold text-fg mb-4">{s.heading}</h2>
            {s.paragraphs?.map((p, i) => (
              <p key={i} className="text-[17px] text-fg-muted leading-relaxed mb-4">
                {p}
              </p>
            ))}
            {s.bullets && (
              <ul className="list-disc pl-6 space-y-2 text-[17px] text-fg-muted leading-relaxed">
                {s.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        ))}

        {c.faqs && c.faqs.length > 0 && (
          <div className="mt-12">
            <h2 className="text-[28px] font-bold text-fg mb-6">{c.faqHeading}</h2>
            <div className="space-y-6">
              {c.faqs.map((f) => (
                <div key={f.q} className="border-b border-line pb-6 last:border-0">
                  <h3 className="text-[20px] font-semibold text-fg mb-2">{f.q}</h3>
                  <p className="text-[17px] text-fg-muted leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {c.related && c.related.length > 0 && (
          <div className="mt-12">
            <h2 className="text-[20px] font-semibold text-fg mb-4">{c.relatedHeading}</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {c.related.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  className="group block bg-surface-1 hover:bg-surface-2 border border-line rounded-lg p-5 transition-colors"
                >
                  <p className="font-semibold text-fg mb-2 leading-snug">{r.title}</p>
                  <p className="text-sm text-fg-muted mb-3 leading-relaxed">{r.blurb}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-[#2968D8] group-hover:gap-2 transition-all">
                    {lang === 'zh-TW' ? '閱讀更多' : 'Read more'}{' '}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
