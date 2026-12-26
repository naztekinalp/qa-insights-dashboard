export type Status = 'GO' | 'CONDITIONAL GO' | 'NO-GO';

export function statusFromScore(score: number, criticalBugs: number): Status {
  if (criticalBugs > 0 || score < 75) return 'NO-GO';
  if (score >= 90) return 'GO';
  return 'CONDITIONAL GO';
}
