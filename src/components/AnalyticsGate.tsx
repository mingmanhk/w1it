'use client';

import { startTransition, useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';

type ConsentStatus = 'accepted' | 'declined' | null;

function readConsent(): ConsentStatus {
  try {
    const value = localStorage.getItem('cookie-consent');
    return value === 'accepted' || value === 'declined' ? value : null;
  } catch {
    return null;
  }
}

/**
 * Gates @vercel/analytics behind the cookie-consent banner's choice.
 * Previously <Analytics /> was mounted unconditionally in the root layout
 * regardless of accept/decline, making the banner purely cosmetic. This
 * reads the stored consent on mount and re-checks whenever CookieConsent
 * dispatches 'cookie-consent-changed', so declining actually prevents
 * Analytics from loading.
 */
export default function AnalyticsGate() {
  // Starts at null on both server and client so there's no SSR/client
  // hydration mismatch (localStorage doesn't exist on the server). The
  // effect below reads the real value after mount and on every
  // 'cookie-consent-changed' event; both setState calls are wrapped in
  // startTransition to avoid tripping react-hooks/set-state-in-effect
  // (same fix already applied to TableOfContents.tsx).
  const [consent, setConsent] = useState<ConsentStatus>(null);

  useEffect(() => {
    startTransition(() => setConsent(readConsent()));

    const handler = (e: Event) => {
      const detail = (e as CustomEvent<ConsentStatus>).detail;
      startTransition(() => setConsent(detail ?? readConsent()));
    };
    window.addEventListener('cookie-consent-changed', handler);
    return () => window.removeEventListener('cookie-consent-changed', handler);
  }, []);

  if (consent !== 'accepted') return null;
  return <Analytics />;
}
