from typing import Optional

import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

COINGECKO_URL = "https://api.coingecko.com/api/v3/coins/markets"
REQUEST_TIMEOUT_SECONDS = 15.0
MIN_TOTAL_VOLUME = 50_000

ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://localhost:3000",
]


class Project(BaseModel):
    name: str
    market_cap: float
    total_volume: float
    fdv: Optional[float] = None


app = FastAPI(title="Crypto Dashboard API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["GET"],
    allow_headers=["*"],
)


async def fetch_coins() -> list[dict]:
    params = {
        "vs_currency": "usd",
        "order": "market_cap_desc",
        "per_page": 250,
        "page": 1,
        "sparkline": "false",
    }
    try:
        async with httpx.AsyncClient(timeout=REQUEST_TIMEOUT_SECONDS) as client:
            response = await client.get(COINGECKO_URL, params=params)
    except httpx.TimeoutException:
        raise HTTPException(status_code=504, detail="CoinGecko request timed out")
    except httpx.HTTPError as exc:
        raise HTTPException(status_code=502, detail=f"CoinGecko request failed: {exc}")

    if response.status_code == 429:
        raise HTTPException(status_code=429, detail="CoinGecko rate limit exceeded")
    if response.status_code >= 500:
        raise HTTPException(status_code=502, detail="CoinGecko upstream error")
    if response.status_code >= 400:
        raise HTTPException(
            status_code=502,
            detail=f"CoinGecko returned status {response.status_code}",
        )

    return response.json()


def passes_filters(coin: dict) -> bool:
    market_cap = coin.get("market_cap")
    total_volume = coin.get("total_volume")
    total_supply = coin.get("total_supply")
    max_supply = coin.get("max_supply")

    if market_cap is None or market_cap <= 0:
        return False
    if total_volume is None or total_volume <= MIN_TOTAL_VOLUME:
        return False
    if total_supply is None or max_supply is None:
        return False
    if total_supply != max_supply:
        return False
    return True


def shape_project(coin: dict) -> Project:
    return Project(
        name=coin.get("name", ""),
        market_cap=coin["market_cap"],
        total_volume=coin["total_volume"],
        fdv=coin.get("fully_diluted_valuation"),
    )


@app.get("/projects", response_model=list[Project])
async def get_projects() -> list[Project]:
    coins = await fetch_coins()
    filtered_coins = [coin for coin in coins if passes_filters(coin)]
    return [shape_project(coin) for coin in filtered_coins]
