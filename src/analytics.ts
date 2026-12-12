/**
 * SolanaPulse Story — Data Journalism & Analytics Engine
 * Powered by CoinGecko API (/coins/categories, /companies/public_treasury/solana,
 * /companies/public_treasury/bitcoin, /simple/price) + Solana Mainnet RPC (TPS / Epoch).
 */

const UA = "SolanaPulseStory/1.0";

export interface SectorNarrative {
  id: string;
  name: string;
  marketCapUsd: number;
  change24hPct: number;
  volume24hUsd: number;
  momentumTag: "ROTATING_IN" | "STEADY" | "COOLING_OFF";
}

export interface TreasuryCompany {
  name: string;
  symbol: string;
  country: string;
  asset: "SOL" | "BTC";
  holdings: number;
  entryValueUsd: number;
  currentValueUsd: number;
  unrealizedPnlUsd: number | null;
  unrealizedPnlPct: number | null;
  avgCostUsd: number | null;
  cushionBeforeLossPct: number | null;
  pctOfSupply: number;
  riskTier: "STRONG_CUSHION" | "UNDERWATER" | "COST_BASIS_UNDISCLOSED";
}

export interface SolanaChainPulse {
  epoch: number | null;
  epochProgressPct: number | null;
  avgTps: number | null;
  avgNonVoteTps: number | null;
  slot: number | null;
  rpcSource: string;
}

async function fetchJsonSafe(url: string, headers: Record<string, string> = {}, timeoutMs = 5500): Promise<any | null> {
  try {
    const res = await fetch(url, {
      headers: { Accept: "application/json", "User-Agent": UA, ...headers },
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchSolanaChainPulse(rpcs: string[]): Promise<SolanaChainPulse> {
  for (const rpc of [...rpcs, "https://api.mainnet-beta.solana.com"]) {
    try {
      const [epRes, perfRes] = await Promise.all([
        fetch(rpc, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json", "User-Agent": UA },
          body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "getEpochInfo", params: [] }),
          signal: AbortSignal.timeout(4000),
        }).then((r) => (r.ok ? r.json() : null)),
        fetch(rpc, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json", "User-Agent": UA },
          body: JSON.stringify({ jsonrpc: "2.0", id: 2, method: "getRecentPerformanceSamples", params: [4] }),
          signal: AbortSignal.timeout(4000),
        }).then((r) => (r.ok ? r.json() : null)),
      ]);
      const ep: any = epRes?.result;
      const samples: any[] = Array.isArray(perfRes?.result) ? perfRes.result : [];
      if (ep) {
        const tps = samples.length
          ? Math.round(samples.reduce((a, s) => a + Number(s.numTransactions || 0) / Math.max(1, Number(s.samplePeriodSecs || 60)), 0) / samples.length)
          : null;
        const nvTps = samples.length && samples[0]?.numNonVoteTransactions != null
          ? Math.round(samples.reduce((a, s) => a + Number(s.numNonVoteTransactions || 0) / Math.max(1, Number(s.samplePeriodSecs || 60)), 0) / samples.length)
          : null;
        return {
          epoch: Number(ep.epoch),
          epochProgressPct: ep.slotsInEpoch ? Math.round((Number(ep.slotIndex) / Number(ep.slotsInEpoch)) * 1000) / 10 : null,
          avgTps: tps,
          avgNonVoteTps: nvTps,
          slot: Number(ep.absoluteSlot),
          rpcSource: new URL(rpc).hostname,
        };
      }
    } catch {}
  }
  return { epoch: null, epochProgressPct: null, avgTps: null, avgNonVoteTps: null, slot: null, rpcSource: "unavailable" };
}

export async function buildStoryBundle(rpcs: string[], apiKey?: string) {
  const isPro = Boolean(apiKey && apiKey.trim());
  const cgBase = isPro ? "https://pro-api.coingecko.com/api/v3" : "https://api.coingecko.com/api/v3";
  const headers: Record<string, string> = isPro ? { "x-cg-pro-api-key": apiKey!.trim() } : {};

  const [catsRaw, solTreasRaw, btcTreasRaw, pricesRaw, chainPulse] = await Promise.all([
    fetchJsonSafe(`${cgBase}/coins/categories?order=market_cap_desc`, headers, 5500),
    fetchJsonSafe(`${cgBase}/companies/public_treasury/solana`, headers, 5500),
    fetchJsonSafe(`${cgBase}/companies/public_treasury/bitcoin`, headers, 5500),
    fetchJsonSafe(`${cgBase}/simple/price?ids=solana,bitcoin,ethereum&vs_currencies=usd&include_24hr_change=true`, headers, 4500),
    fetchSolanaChainPulse(rpcs),
  ]);

  const targetMatcher = /solana|depin|artificial intelligence|\bai\b|real world assets|rwa|meme|decentralized exchange|liquid staking|payments/i;
  const catsList: any[] = Array.isArray(catsRaw) ? catsRaw : [];
  const sectors: SectorNarrative[] = catsList
    .filter((c) => c && targetMatcher.test(String(c.name || "")) && Number(c.market_cap || 0) > 50_000_000)
    .slice(0, 12)
    .map((c) => {
      const chg = Number(c.market_cap_change_24h || 0);
      return {
        id: String(c.id || ""),
        name: String(c.name || ""),
        marketCapUsd: Math.round(Number(c.market_cap || 0)),
        change24hPct: Math.round(chg * 100) / 100,
        volume24hUsd: Math.round(Number(c.volume_24h || 0)),
        momentumTag: chg >= 1.5 ? "ROTATING_IN" : chg <= -1.0 ? "COOLING_OFF" : "STEADY",
      };
    })
    .sort((a, b) => b.change24hPct - a.change24hPct);

  const mapTreasury = (raw: any, asset: "SOL" | "BTC"): TreasuryCompany[] => {
    const arr: any[] = Array.isArray(raw?.companies) ? raw.companies.slice(0, 8) : [];
    return arr.map((c) => {
      const hold = Number(c.total_holdings || 0);
      const entry = Number(c.total_entry_value_usd || 0);
      const cur = Number(c.total_current_value_usd || 0);
      const hasEntry = entry > 0;
      const pnlUsd = hasEntry ? Math.round(cur - entry) : null;
      const pnlPct = hasEntry ? Math.round(((cur - entry) / entry) * 1000) / 10 : null;
      const avgCost = hasEntry && hold > 0 ? Math.round((entry / hold) * 100) / 100 : null;
      const cushion = hasEntry && cur > 0 ? Math.round(((cur - entry) / cur) * 1000) / 10 : null;
      const riskTier: TreasuryCompany["riskTier"] = !hasEntry
        ? "COST_BASIS_UNDISCLOSED"
        : cur >= entry
          ? "STRONG_CUSHION"
          : "UNDERWATER";
      return {
        name: String(c.name || "Company"),
        symbol: String(c.symbol || ""),
        country: String(c.country || ""),
        asset,
        holdings: Math.round(hold * 100) / 100,
        entryValueUsd: Math.round(entry),
        currentValueUsd: Math.round(cur),
        unrealizedPnlUsd: pnlUsd,
        unrealizedPnlPct: pnlPct,
        avgCostUsd: avgCost,
        cushionBeforeLossPct: cushion,
        pctOfSupply: Number(c.percentage_of_total_supply || 0),
        riskTier,
      };
    });
  };

  const solCompanies = mapTreasury(solTreasRaw, "SOL");
  const btcCompanies = mapTreasury(btcTreasRaw, "BTC");
  const solTotalHeld = Number(solTreasRaw?.total_holdings || 0);
  const solTotalUsd = Number(solTreasRaw?.total_value_usd || 0);
  const solDomPct = Number(solTreasRaw?.market_cap_dominance || 0);

  const topGainer = sectors[0];
  const topLaggard = sectors[sectors.length - 1];
  const solPx = Number(pricesRaw?.solana?.usd || 0);
  const solChg = Number(pricesRaw?.solana?.usd_24h_change || 0);

  const editorialMarkdown = [
    `## SolanaPulse Daily Data Story (${new Date().toISOString().slice(0, 10)})`,
    `- **Network Health (Solana Mainnet RPC):** Epoch **#${chainPulse.epoch ?? "live"}** (${chainPulse.epochProgressPct ?? "—"}% complete) processing **${chainPulse.avgTps?.toLocaleString() ?? "live"} TPS** (${chainPulse.avgNonVoteTps?.toLocaleString() ?? "live"} non-vote TPS).`,
    `- **Public SOL Treasuries (CoinGecko):** Public companies hold **${Math.round(solTotalHeld).toLocaleString()} SOL** (**$${(solTotalUsd / 1e9).toFixed(2)}B USD**, **${solDomPct}%** of total SOL market cap), led by **${solCompanies[0]?.name || "institutional holders"}** (${Math.round(solCompanies[0]?.holdings || 0).toLocaleString()} SOL).`,
    topGainer
      ? `- **Narrative Rotation Leader:** **${topGainer.name}** leads sector momentum at **${topGainer.change24hPct >= 0 ? "+" : ""}${topGainer.change24hPct}%** (24h) across $${(topGainer.marketCapUsd / 1e9).toFixed(2)}B market cap${topLaggard && topLaggard.id !== topGainer.id ? `, while **${topLaggard.name}** lags at **${topLaggard.change24hPct}%**` : ""}.`
      : `- **Market Pulse:** SOL trades at **$${solPx.toFixed(2)}** (${solChg >= 0 ? "+" : ""}${solChg.toFixed(2)}% 24h).`,
    `- *Data Powered by CoinGecko API (https://www.coingecko.com/en/api) + Solana Mainnet RPC.*`,
  ].join("\n");

  return {
    generatedAtUtc: new Date().toISOString(),
    solPriceUsd: solPx,
    solChange24hPct: Math.round(solChg * 100) / 100,
    chainPulse,
    treasurySummary: {
      solTotalHoldings: Math.round(solTotalHeld),
      solTotalValueUsd: Math.round(solTotalUsd),
      solMarketCapDominancePct: solDomPct,
      solCompanyCount: solCompanies.length,
      btcCompanyCount: btcCompanies.length,
    },
    sectors,
    solCompanies,
    btcCompanies,
    editorialMarkdown,
    attribution: {
      provider: "Powered by CoinGecko API",
      url: "https://www.coingecko.com/en/api",
    },
  };
}
