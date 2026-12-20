// The reports drifting behind the hero (ReportStream.astro). Their texts are
// jokes, adapted to each language in src/i18n/reports/; keys and enum values
// stay in English, as in the API.
export type Verdict = 'positive' | 'negative' | 'inconclusive';

export interface StreamReport {
  json: Record<string, string>;
  verdict: Verdict;
}

/** A report of the given type and reason, whose content is in `field`. */
export function report(
  type: string,
  reason: string,
  field: 'title' | 'text' | 'bio',
  value: string,
  verdict: Verdict,
  context?: string,
): StreamReport {
  return { json: { type, reason, [field]: value, ...(context ? { context } : {}) }, verdict };
}
