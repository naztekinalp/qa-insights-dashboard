export function qualityScore(input: {
  coverage: number;
  criticalBugs: number;
  openRisks: number;
  flakyRate: number;
}): number {
  if (input.criticalBugs > 0) return 0;
  let score = 100;
  score -= Math.max(0, 85 - input.coverage) * 0.6;
  score -= input.openRisks * 5;
  score -= input.flakyRate * 2;
  return Math.max(0, Math.min(100, Math.round(score)));
}
