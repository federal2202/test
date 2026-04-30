/**
 * Format a large number into a compact human-readable string with a $ prefix.
 * e.g. 1_230_000_000 -> "$1.23B"
 * Returns "—" for null, undefined, or NaN values.
 */
export function formatCurrency(value) {
  if (value == null || isNaN(value)) return '—'

  const abs = Math.abs(value)

  if (abs >= 1_000_000_000) {
    return '$' + (value / 1_000_000_000).toFixed(2) + 'B'
  }
  if (abs >= 1_000_000) {
    return '$' + (value / 1_000_000).toFixed(2) + 'M'
  }
  if (abs >= 1_000) {
    return '$' + (value / 1_000).toFixed(2) + 'K'
  }

  return '$' + value.toFixed(2)
}
