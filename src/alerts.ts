export function shouldAlert(score: number, criticalBugs: number): boolean {
  return criticalBugs > 0 || score < 75;
}
