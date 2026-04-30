import React, { useState, useMemo } from 'react'
import { useProjects } from './hooks/useProjects.js'
import { filterAndSort } from './utils/filterAndSort.js'
import Filters from './components/Filters.jsx'
import Table from './components/Table.jsx'

export default function App() {
  const { projects, loading, error } = useProjects()

  // Filter state
  const [search, setSearch]   = useState('')
  const [fdvMax, setFdvMax]   = useState('')

  // Sort state — default: market_cap descending
  const [sortKey, setSortKey] = useState('market_cap')
  const [sortDir, setSortDir] = useState('desc')

  function handleSort(key, dir) {
    setSortKey(key)
    setSortDir(dir)
  }

  // Derived list: recomputed only when dependencies change
  const visibleProjects = useMemo(
    () => filterAndSort(projects, search, fdvMax, sortKey, sortDir),
    [projects, search, fdvMax, sortKey, sortDir]
  )

  return (
    <div className="min-h-screen bg-zinc-900 text-slate-100">
      {/* Header */}
      <header className="border-b border-zinc-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
          <h1 className="text-xl font-semibold tracking-tight">
            Crypto Dashboard
          </h1>
          {!loading && !error && (
            <span className="ml-auto text-xs text-zinc-500">
              {visibleProjects.length} / {projects.length} projects
            </span>
          )}
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Loading state */}
        {loading && (
          <div className="flex items-center justify-center py-24 gap-3 text-zinc-400">
            <svg
              className="animate-spin h-5 w-5 text-indigo-500"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12" cy="12" r="10"
                stroke="currentColor" strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8H4z"
              />
            </svg>
            <span className="text-sm">Fetching projects…</span>
          </div>
        )}

        {/* Error state */}
        {error && !loading && (
          <div className="rounded-xl border border-red-800 bg-red-950/40 px-5 py-4 text-sm text-red-400">
            <span className="font-semibold">Failed to load data:</span> {error}
            <p className="mt-1 text-xs text-red-600">
              Make sure the backend is running on{' '}
              <code className="font-mono">http://localhost:8000</code>.
            </p>
          </div>
        )}

        {/* Data */}
        {!loading && !error && (
          <>
            <Filters
              search={search}
              onSearch={setSearch}
              fdvMax={fdvMax}
              onFdvMax={setFdvMax}
            />

            <Table
              projects={visibleProjects}
              sortKey={sortKey}
              sortDir={sortDir}
              onSort={handleSort}
            />
          </>
        )}
      </main>
    </div>
  )
}
