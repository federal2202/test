/**
 * Filter and sort a list of projects based on the given criteria.
 *
 * @param {Array}  projects   - Raw project array from the API
 * @param {string} search     - Case-insensitive partial name match
 * @param {string} fdvMax     - String from input; filter fdv <= fdvMax (empty = no filter)
 * @param {string} sortKey    - "market_cap" | "total_volume"
 * @param {string} sortDir    - "asc" | "desc"
 * @returns {Array} filtered and sorted projects
 */
export function filterAndSort(projects, search, fdvMax, sortKey, sortDir) {
  let result = [...projects]

  // Search filter — case-insensitive partial match on name
  if (search.trim()) {
    const lower = search.trim().toLowerCase()
    result = result.filter((p) =>
      (p.name ?? '').toLowerCase().includes(lower)
    )
  }

  // FDV filter — show only rows where fdv <= fdvMax
  const parsedFdv = parseFloat(fdvMax)
  if (!isNaN(parsedFdv) && fdvMax.trim() !== '') {
    result = result.filter((p) => {
      if (p.fdv == null) return false
      return p.fdv <= parsedFdv
    })
  }

  // Sort — treat null/undefined as -Infinity so they sink to the bottom
  result.sort((a, b) => {
    const aVal = a[sortKey] ?? -Infinity
    const bVal = b[sortKey] ?? -Infinity
    return sortDir === 'asc' ? aVal - bVal : bVal - aVal
  })

  return result
}
