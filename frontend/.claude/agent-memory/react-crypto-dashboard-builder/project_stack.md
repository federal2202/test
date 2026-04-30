---
name: Frontend stack and architecture
description: Tech stack, file layout, and architecture decisions for this crypto dashboard
type: project
---

Stack: React 18 + Vite + Tailwind CSS 3. Plain JavaScript (no TypeScript). No tests.

Architecture:
- `src/App.jsx` — root; holds all filter/sort state via useState; computes derived list via useMemo
- `src/hooks/useProjects.js` — fetch + loading/error state; uses cleanup flag pattern to avoid setState on unmounted component
- `src/utils/filterAndSort.js` — pure function; receives (projects, search, fdvMax, sortKey, sortDir) → filtered+sorted array
- `src/utils/format.js` — formatCurrency helper; renders null as "—", large numbers as $1.23B/$456.7M/$1.23K
- `src/components/Filters.jsx` — controlled inputs; receives state+setters from App
- `src/components/Table.jsx` — receives already-processed array; handles empty state; clickable headers toggle sort
- `src/components/SortIcon.jsx` — tiny presentational component for ▲▼ indicators

**Why:** Clean separation so filter/sort logic can be swapped without touching components.

**How to apply:** Keep the filterAndSort utility as the single place for all data transformation. Components only render — they never filter or sort directly.
