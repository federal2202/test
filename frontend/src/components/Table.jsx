import React from 'react'
import SortIcon from './SortIcon.jsx'
import { formatCurrency } from '../utils/format.js'

const SORTABLE_COLUMNS = [
  { key: 'market_cap',    label: 'Market Cap' },
  { key: 'total_volume',  label: 'Volume (24h)' },
]

/**
 * Renders the projects data table.
 * Receives the already-filtered & sorted data via props.
 * sortKey / sortDir / onSort manage column-header click behavior.
 */
export default function Table({ projects, sortKey, sortDir, onSort }) {
  if (projects.length === 0) {
    return (
      <div className="flex items-center justify-center py-20 text-zinc-500 text-sm">
        No projects match your filters.
      </div>
    )
  }

  function handleHeaderClick(key) {
    if (sortKey === key) {
      onSort(key, sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      onSort(key, 'desc')
    }
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-800">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-zinc-800/60 text-zinc-400 uppercase text-xs tracking-wide">
            <th className="px-4 py-3 text-left font-medium w-8">#</th>
            <th className="px-4 py-3 text-left font-medium">Name</th>

            {SORTABLE_COLUMNS.map(({ key, label }) => (
              <th
                key={key}
                onClick={() => handleHeaderClick(key)}
                className="px-4 py-3 text-right font-medium cursor-pointer select-none hover:text-indigo-400 transition-colors"
              >
                {label}
                <SortIcon active={sortKey === key} dir={sortDir} />
              </th>
            ))}

            <th className="px-4 py-3 text-right font-medium">FDV</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-zinc-800">
          {projects.map((project, idx) => (
            <tr
              key={project.name ?? idx}
              className="hover:bg-zinc-800/50 transition-colors"
            >
              <td className="px-4 py-3 text-zinc-500">{idx + 1}</td>

              <td className="px-4 py-3 font-medium text-slate-100">
                {project.name ?? '—'}
              </td>

              <td className="px-4 py-3 text-right text-slate-300 tabular-nums">
                {formatCurrency(project.market_cap)}
              </td>

              <td className="px-4 py-3 text-right text-slate-300 tabular-nums">
                {formatCurrency(project.total_volume)}
              </td>

              <td className="px-4 py-3 text-right text-slate-300 tabular-nums">
                {formatCurrency(project.fdv)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
