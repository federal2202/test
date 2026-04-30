# Crypto Dashboard Backend

Minimal FastAPI service that fetches market data from CoinGecko, applies business
filters, and exposes the result on `GET /projects`.

## Filter rules

A project is returned only if all of:

- `market_cap > 0`
- `total_supply == max_supply` (both non-null)
- `total_volume > 50_000`

## Response shape

```json
[
  { "name": "...", "market_cap": 0.0, "total_volume": 0.0, "fdv": null }
]
```

## Run

1. Create a virtualenv (optional but recommended):
   ```bash
   python -m venv .venv && source .venv/bin/activate
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Start the server:
   ```bash
   uvicorn main:app --reload
   ```
4. Try it:
   - `curl http://localhost:8000/projects`
   - Interactive docs: http://localhost:8000/docs

CORS is enabled for `http://localhost:5173` and `http://localhost:3000`.
