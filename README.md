# SolanaPulse Story — Narrative Rotation, Public SOL Treasuries & Live Chart Embeds

[![Live Dashboard](https://img.shields.io/badge/Live%20Hub-solanapulse--story.lushha21.workers.dev-8dc63f)](https://solanapulse-story.lushha21.workers.dev/)
[![Powered by CoinGecko API](https://img.shields.io/badge/Data-Powered%20by%20CoinGecko%20API-8dc63f)](https://www.coingecko.com/en/api)

> **Turn CoinGecko sector & corporate treasury data into publishable Solana data stories and live auto-updating embeds.**

- **Live Research Dashboard**: https://solanapulse-story.lushha21.workers.dev/
- **Drop-In Live SVG Chart**: https://solanapulse-story.lushha21.workers.dev/embed/narrative-chart.svg
- **Live Demo Video**: https://solanapulse-story.lushha21.workers.dev/demo

## Live Auto-Updating Chart Embed (Rendered Directly From Our Edge Worker!)

![Solana Narrative Rotation Live](https://solanapulse-story.lushha21.workers.dev/embed/narrative-chart.svg)

## Screenshots

| Daily Data Story Brief & Public SOL Treasuries | Narrative Rotation & Live Embeddable Chart Studio |
| :---: | :---: |
| ![Story & Treasuries](docs/screenshots/01_story_treasuries.png) | ![Sectors & Embed](docs/screenshots/02_sectors_embed.png) |

## How CoinGecko API Is Used

1. **Corporate Public Treasury Tracker (`/api/v3/companies/public_treasury/solana` & `/bitcoin`)**: Tracks live institutional SOL & BTC holdings, total USD market value, percentage of supply, cost basis, and drawdown cushion before loss.
2. **Sector Narrative Rotation (`/api/v3/coins/categories`)**: Tracks 24h market-cap momentum and trading volume across Solana, RWA, AI, DePIN, Meme, and DEX narratives to classify `ROTATING_IN`, `STEADY`, and `COOLING_OFF` sectors.
3. **Live Spot Context (`/api/v3/simple/price`)**: Pairs real-time SOL/BTC/ETH spot moves with auto-generated Markdown briefs ready to copy straight into Substack, Medium, or X.
4. Supports optional `COINGECKO_API_KEY` (Pro/Analyst) via `.env` and displays **"Powered by CoinGecko API"** attribution everywhere including inside every embedded SVG chart.

## How Solana Is Used

- **Direct Solana Mainnet RPC (`getEpochInfo` + `getRecentPerformanceSamples`)**: Verifies live Solana Mainnet epoch number, epoch completion %, absolute slot, total TPS, and non-vote TPS directly from the chain for every generated data story.

## Quick Start

```bash
git clone https://github.com/buibuibui9527/solanapulse-story.git
cd solanapulse-story
cp .env.example .env
npm run dev

# Run automated 4/4 live E2E smoke test:
npm test
```

## License & Attribution

MIT License. Built specifically for the **CoinGecko Long Tail Hackathon (Analytics, Data & Media Track)** in December 2026.  
Market, category, and public treasury data **[Powered by CoinGecko API](https://www.coingecko.com/en/api)**.
