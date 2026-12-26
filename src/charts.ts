export interface ModuleCoverage {
  name: string;
  coverage: number;
}

export function toChartData(modules: ModuleCoverage[]) {
  return {
    labels: modules.map(m => m.name),
    values: modules.map(m => m.coverage)
  };
}
