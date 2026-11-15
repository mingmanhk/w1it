/**
 * Single source of truth for case-study slugs.
 *
 * Both `middleware.ts` (legacy /blog/<slug> -> /case-studies/<slug> redirects)
 * and `src/app/sitemap.ts` need the full, current list of case-study slugs.
 * Previously middleware.ts kept its own hardcoded copy that drifted out of
 * sync with the real case-study folders — 6 of 15 case studies had no
 * redirect and 404'd. Importing from here instead of hand-maintaining two
 * separate lists prevents that drift from recurring.
 */

export const CASE_STUDY_SLUGS = [
  'ai-noc-unified-security-monitoring',
  'bilingual-documentation-global-trade',
  'building-in-house-private-ai-assistant',
  'choosing-it-support-model',
  'ferry-company-backup-modernization',
  'fortigate-active-active-asymmetric-traffic-troubleshooting',
  'fortigate-fortibleed-incident-response',
  'fragmented-it-standardized-infrastructure',
  'it-governance-and-standardized-operations',
  'missing-it-checklist-outage-recovery',
  'network-security-remote-teams',
  'top-it-mistakes-small-businesses',
  'vmware-to-hyperv-migration',
  'why-businesses-need-it-documentation',
  'wifi-setup-guide-seattle',
] as const;

/** Legacy slugs (e.g. renamed case studies) that map to a current slug above. */
export const CASE_STUDY_SLUG_ALIASES: Record<string, string> = {
  'vmware-veeam-backup-modernization-ferry-company': 'ferry-company-backup-modernization',
};
