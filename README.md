# Crypto Dashboard

A simple full-stack crypto dashboard.

- **Backend** — FastAPI service that proxies CoinGecko, applies business filters, and exposes `GET /projects`.
- **Frontend** — React + Vite + Tailwind dark-themed UI with search, FDV filter, and sortable columns.

```
test task/
├── backend/   # FastAPI app (main.py)
└── frontend/  # React + Vite app
```

---

## How to run

You'll need **two terminals** — one for the backend, one for the frontend.

### 1. Backend (terminal 1)

Requires Python 3.10+.

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

- API runs on **http://localhost:8000**
- Try it: `curl http://localhost:8000/projects`
- Interactive docs: http://localhost:8000/docs

### 2. Frontend (terminal 2)

Requires Node.js 18+.

```bash
cd frontend
npm install
npm run dev
```

- App runs on **http://localhost:5173**
- The backend must be running first, otherwise the UI shows an error state.

---

## What was completed

### Backend (`backend/main.py`)
- Single-file FastAPI service.
- `GET /projects` fetches the top 250 coins from CoinGecko (`/coins/markets`, ordered by market cap desc).
- Applies the required filter rules:
  - `market_cap > 0`
  - `total_supply == max_supply` (both must be non-null)
  - `total_volume > 50_000`
- Returns the shape required by the spec: `{ name, market_cap, total_volume, fdv }`.
- Handles upstream failures with appropriate status codes: timeout → `504`, rate limit → `429`, 5xx/4xx from CoinGecko → `502`.
- CORS enabled for `http://localhost:5173` and `http://localhost:3000`.
- Pydantic model validates the response shape.

### Frontend (`frontend/`)
- React + Vite + Tailwind, **dark theme** (zinc-900 background, slate-100 text, indigo accents).
- Modular structure — logic separated from UI:
  ```
  src/
    App.jsx                 root component, owns filter/sort state
    hooks/useProjects.js    fetch + loading/error state
    utils/filterAndSort.js  pure filter + sort functions
    utils/format.js         number formatting ($1.23B / $456.7M)
    components/Filters.jsx  search + FDV-max inputs
    components/Table.jsx    sortable data table
    components/SortIcon.jsx ▲▼ direction indicator
  ```
- Features:
  - Live data from `http://localhost:8000/projects`.
  - Search by name (case-insensitive partial match).
  - Max FDV filter (numeric input, inclusive `<=`).
  - Click column headers to sort by `market_cap` or `total_volume` — toggles asc/desc.
  - Loading spinner and error banner with a hint to start the backend.
  - Null/missing values render as `—` and don't crash sort/filter.
  - Header shows `visible / total` project count.

---

## Assumptions & limitations

### Backend
- **No CoinGecko API key.** Uses the free public tier — rate-limited to roughly 10–30 requests/minute. Hitting the limit returns `429`.
- **No caching.** Every request to `/projects` triggers a fresh CoinGecko call. For an MVP this is fine; in production you'd want a short TTL cache (e.g., 30–60s).
- **Page 1 only.** Fetches the top 250 coins by market cap. Coins ranked below 250 are never considered. This was a deliberate scope choice — adding pagination would be straightforward but wasn't required.
- **Strict equality for `total_supply == max_supply`.** This is a tight filter: it excludes any coin still being mined/emitted (Bitcoin, Litecoin, etc., where circulating supply hasn't reached the cap) and any coin with no max supply (Ethereum, Solana, etc.). The result is mostly fully-diluted/fully-issued tokens.
- **No tests.** MVP scope; the logic is small and easy to verify manually via `/docs`.
- **Synchronous per-request flow.** Single CoinGecko call per `/projects` hit, no background refresh.

### Frontend
- **Backend port hard-coded** to `http://localhost:8000` in `useProjects.js`. Easy to lift into an env var if needed.
- **No pagination / virtualization.** The list is at most ~250 rows after filtering (usually far fewer), so rendering everything in one table is fine.
- **No debounce on the search input.** Filtering runs on every keystroke; cheap because the dataset is small and `filterAndSort` is memoized via `useMemo`.
- **FDV filter is inclusive (`<=`)**, and rows with null `fdv` are kept by the filter (they sink to the bottom when sorting).
- **Single fetch on mount.** No auto-refresh / refetch button — reload the page to refetch.
- **No tests, no TypeScript.** MVP scope, prioritizing readability.
