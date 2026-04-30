import React from 'react'

/**
 * Controlled filter bar: search input + FDV max filter.
 * All state lives in the parent (App); this component only renders.
 */
export default function Filters({ search, onSearch, fdvMax, onFdvMax }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-6">
      {/* Name search */}
      <div className="flex-1">
        <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">
          Search by name
        </label>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="e.g. Bitcoin"
          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
        />
      </div>

      {/* FDV max filter */}
      <div className="sm:w-64">
        <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">
          Max FDV ($)
        </label>
        <input
          type="number"
          value={fdvMax}
          onChange={(e) => onFdvMax(e.target.value)}
          placeholder="e.g. 1000000000"
          min="0"
          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
        />
        <p className="mt-1 text-xs text-zinc-500">Shows rows where FDV &le; this value</p>
      </div>
    </div>
  )
}
