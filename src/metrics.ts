export interface DashboardMetrics {
  qualityScore: number;
  criticalBugs: number;
  openRisks: number;
  coverage: number;
  releaseStatus: 'GO' | 'CONDITIONAL GO' | 'NO-GO';
}

export function summarize(metrics: DashboardMetrics): string {
  return `Quality ${metrics.qualityScore} | ${metrics.releaseStatus} | Coverage ${metrics.coverage}%`;
}
