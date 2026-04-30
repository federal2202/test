# Crypto Dashboard

A minimal dark-themed crypto dashboard built with React + Vite + Tailwind CSS.

## Prerequisites

- Node.js 18+
- Backend API running on `http://localhost:8000` (endpoint: `GET /projects`)

## Run

```bash
npm install
npm run dev
```

App runs on **http://localhost:5173** by default.

## Features

- Live data from `http://localhost:8000/projects`
- Search by project name (case-insensitive partial match)
- Max FDV filter — shows only rows where `fdv <= entered value`
- Clickable column headers to sort by `market_cap` or `total_volume` (toggle asc/desc)
- Large numbers formatted as $1.23B / $456.7M / $1.23K
- Null/missing values displayed as "—"
- Loading spinner and error message if the API is unreachable

## Project structure

```
src/
  App.jsx                  # Root component — state + composition
  main.jsx                 # React entry point
  index.css                # Tailwind directives
  hooks/
    useProjects.js         # Data fetching (fetch + loading/error state)
  utils/
    filterAndSort.js       # Pure filter + sort logic
    format.js              # Number formatting helpers
  components/
    Filters.jsx            # Search input + FDV filter
    Table.jsx              # Data table with sortable headers
    SortIcon.jsx           # Inline sort direction indicator
```
