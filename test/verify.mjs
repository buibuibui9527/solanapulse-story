#!/usr/bin/env node
/**
 * Automated Live 4/4 E2E Verification Suite for SolanaPulse Story
 */

const BASE = (process.argv[2] || "https://solanapulse-story.lushha21.workers.dev").replace(/\/+$/, "");
let passed = 0, failed = 0;

async function check(name, fn) {
  const t0 = Date.now();
  try {
    const info = await fn();
    passed++;
    console.log(`[PASS] ${name} (${Date.now() - t0}ms) -> ${info}`);
  } catch (e) {
    failed++;
    console.error(`[FAIL] ${name} (${Date.now() - t0}ms) -> ${e.message}`);
  }
}

console.log(`=== SolanaPulse Story E2E Verifier (${BASE}) ===\n`);

await check("1/4 Story Hub HTML & CoinGecko attribution", async () => {
  const r = await fetch(`${BASE}/`);
  const t = await r.text();
  if (r.status !== 200 || !t.includes("Powered by CoinGecko API")) throw new Error("Missing UI/attribution");
  return `HTTP 200, ${t.length} bytes`;
});

await check("2/4 /health endpoint", async () => {
  const d = await (await fetch(`${BASE}/health`)).json();
  if (!d.ok) throw new Error("Unhealthy");
  return `${d.service}@${d.version}`;
});

await check("3/4 /api/story (CoinGecko Categories + Public SOL Treasuries + Solana RPC)", async () => {
  const d = await (await fetch(`${BASE}/api/story`)).json();
  if (!d.chainPulse?.epoch || !d.editorialMarkdown || (d.sectors?.length || 0) < 5 || (d.solCompanies?.length || 0) < 4) {
    throw new Error(`Incomplete story: sectors=${d.sectors?.length}, companies=${d.solCompanies?.length}`);
  }
  return `epoch=${d.chainPulse.epoch}, tps=${d.chainPulse.avgTps}, sol=$${d.solPriceUsd}, solCompanies=${d.solCompanies.length}, sectors=${d.sectors.length}`;
});

await check("4/4 /embed/narrative-chart.svg Live Embeddable SVG", async () => {
  const r = await fetch(`${BASE}/embed/narrative-chart.svg`);
  const t = await r.text();
  if (r.status !== 200 || !t.includes("<svg") || !t.includes("<rect x=") || t.length < 1500) throw new Error(`Incomplete SVG (${t.length}B)`);
  return `HTTP 200, ${t.length} bytes SVG with live sector bars`;
});

console.log(`\n========== SUMMARY: ${passed}/${passed + failed} PASS ==========`);
process.exit(failed > 0 ? 1 : 0);
