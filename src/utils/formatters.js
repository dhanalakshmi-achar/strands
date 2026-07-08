/**
 * Normalizes floating point readings from the AI scanner matrix
 */
export function formatPercentage(value) {
  return `${Math.round(value * 100)}%`;
}

export function formatMetricReading(value, unit = 'cm²') {
  return `${value} / ${unit}`;
}
 