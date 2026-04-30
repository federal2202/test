import React from 'react'

/**
 * Small inline sort indicator shown next to a sortable column header.
 * active=true means this column is the current sort key.
 */
export default function SortIcon({ active, dir }) {
  if (!active) {
    return (
      <span className="ml-1 text-zinc-600 text-xs">&#8597;</span>
    )
  }
  return (
    <span className="ml-1 text-indigo-400 text-xs">
      {dir === 'asc' ? '▲' : '▼'}
    </span>
  )
}
