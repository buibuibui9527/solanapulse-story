export function renderStoryHtml(baseUrl: string): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>SolanaPulse Story — Narrative Rotation, Public SOL Treasuries &amp; Live Embed Charts</title>
  <meta name="description" content="Data-journalism research hub tracking Solana sector narrative rotation, public SOL/BTC corporate treasury risk, and drop-in live SVG charts for writers — Powered by CoinGecko API + Solana RPC." />
  <style>
    :root { --bg:#070b14; --panel:#0f172a; --panel2:#131f38; --border:rgba(148,163,184,0.2); --text:#f8fafc; --muted:#94a3b8; --green:#22c55e; --red:#f43f5e; --cyan:#38bdf8; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: radial-gradient(circle at 15% 0%, rgba(141,198,63,0.11), transparent 40%), radial-gradient(circle at 85% 15%, rgba(56,189,248,0.12), transparent 45%), var(--bg); color: var(--text); font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", sans-serif; line-height: 1.55; }
    .wrap { max-width: 1120px; margin: 0 auto; padding: 24px 18px 64px; }
    header { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; padding-bottom:16px; border-bottom:1px solid var(--border); margin-bottom:24px; }
    .brand { display:flex; align-items:center; gap:10px; font-weight:900; font-size:19px; }
    .dot-logo { width:34px; height:34px; border-radius:10px; background:linear-gradient(135deg,#8dc63f,#38bdf8); display:grid; place-items:center; color:#041019; font-weight:900; }
    .cg-pill { display:inline-flex; align-items:center; gap:7px; padding:6px 12px; border-radius:999px; background:rgba(141,198,63,0.14); border:1px solid rgba(141,198,63,0.42); color:#bef264; font-size:12.5px; font-weight:700; text-decoration:none; }
    h1 { font-size:clamp(26px,4vw,40px); font-weight:900; letter-spacing:-0.9px; margin-bottom:8px; }
    h1 span { color:#bef264; }
    .lead { color:var(--muted); font-size:15.5px; max-width:780px; margin-bottom:22px; }
    .kpis { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:12px; margin-bottom:20px; }
    .kpi { background:var(--panel); border:1px solid var(--border); border-radius:14px; padding:15px 16px; }
    .kpi-k { font-size:11.5px; color:var(--muted); font-weight:700; text-transform:uppercase; letter-spacing:0.5px; }
    .kpi-v { font-size:23px; font-weight:900; margin-top:4px; }
    .story-box { background:linear-gradient(135deg, rgba(141,198,63,0.10), var(--panel) 60%); border:1px solid rgba(141,198,63,0.38); border-radius:18px; padding:20px; margin-bottom:20px; }
    .story-head { display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:10px; }
    pre.md { background:#060a14; border:1px solid var(--border); border-radius:12px; padding:14px; white-space:pre-wrap; font-size:13.5px; color:#e2e8f0; font-family:ui-monospace,SFMono-Regular,Menlo,monospace; }
    .btn { background:#38bdf8; color:#041019; border:0; border-radius:10px; padding:9px 14px; font-weight:800; font-size:13px; cursor:pointer; }
    .panel { background:var(--panel); border:1px solid var(--border); border-radius:16px; padding:18px; margin-bottom:20px; overflow-x:auto; }
    .panel h2 { font-size:17.5px; font-weight:800; margin-bottom:12px; }
    table { width:100%; border-collapse:collapse; font-size:13.5px; min-width:680px; }
    th { text-align:left; font-size:11.5px; color:var(--muted); text-transform:uppercase; padding:9px 8px; border-bottom:1px solid var(--border); }
    td { padding:10px 8px; border-bottom:1px solid rgba(148,163,184,0.1); }
    .pos { color:#4ade80; font-weight:800; }
    .neg { color:#fb7185; font-weight:800; }
    .pill { padding:3px 9px; border-radius:999px; font-size:11px; font-weight:800; }
    .pill.ROTATING_IN, .pill.STRONG_CUSHION { background:rgba(34,197,94,0.14); color:#4ade80; border:1px solid rgba(34,197,94,0.4); }
    .pill.STEADY, .pill.COST_BASIS_UNDISCLOSED { background:rgba(56,189,248,0.14); color:#38bdf8; border:1px solid rgba(56,189,248,0.4); }
    .pill.COOLING_OFF, .pill.UNDERWATER { background:rgba(244,63,94,0.14); color:#fb7185; border:1px solid rgba(244,63,94,0.4); }
    .embed-box { display:grid; grid-template-columns:repeat(auto-fit,minmax(320px,1fr)); gap:16px; align-items:center; }
    footer { display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px; font-size:12.5px; color:var(--muted); padding-top:16px; border-top:1px solid var(--border); }
    footer a { color:#bef264; text-decoration:none; font-weight:700; }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <div class="brand"><div class="dot-logo">S</div><span>SolanaPulse Story</span></div>
      <a class="cg-pill" href="https://www.coingecko.com/en/api" target="_blank" rel="noopener">● Powered by CoinGecko API + Solana RPC</a>
    </header>

    <h1>Solana <span>Narrative Rotation</span> &amp; Corporate Treasury Risk</h1>
    <p class="lead">Turn raw CoinGecko sector &amp; corporate treasury telemetry into publishable data stories, risk scorecards, and live auto-updating SVG charts for Substack, Medium, GitHub, and Notion.</p>

    <section class="kpis" id="kpis"></section>

    <section class="story-box">
      <div class="story-head">
        <h2>Auto-Generated Daily Research Brief (Ready for Substack / X / Newsletter)</h2>
        <button class="btn" id="copyMdBtn">Copy Markdown Brief</button>
      </div>
      <pre class="md" id="mdBrief">Loading live CoinGecko + Solana telemetry...</pre>
    </section>

    <section class="panel">
      <h2>Public Corporate SOL Treasuries — Holdings &amp; Risk Scorecard (CoinGecko)</h2>
      <table>
        <thead>
          <tr><th>Public Company</th><th>Ticker</th><th>Country</th><th>SOL Held</th><th>Market Value</th><th>Cost Basis</th><th>Cushion / Status</th></tr>
        </thead>
        <tbody id="solTreasBody"></tbody>
      </table>
    </section>

    <section class="panel">
      <h2>Crypto &amp; Solana Sector Narrative Rotation (24h Momentum)</h2>
      <table>
        <thead>
          <tr><th>Sector / Narrative</th><th>Market Cap</th><th>24h Volume</th><th>24h Change</th><th>Rotation Signal</th></tr>
        </thead>
        <tbody id="sectorBody"></tbody>
      </table>
    </section>

    <section class="panel">
      <h2>Drop-In Live SVG Chart Embed for Writers (Auto-Updates Forever)</h2>
      <div class="embed-box">
        <img src="/embed/narrative-chart.svg" alt="Live Solana Narrative Rotation Chart" style="width:100%;border-radius:12px;border:1px solid rgba(148,163,184,0.2);" />
        <div>
          <p style="color:#cbd5e1;font-size:14px;margin-bottom:10px;">Paste this one-line Markdown or HTML snippet into any blog, newsletter, or GitHub README — the chart updates live on every reader view:</p>
          <pre class="md" id="embedSnippet">![Solana Narrative Rotation](${baseUrl}/embed/narrative-chart.svg)</pre>
          <button class="btn" id="copyEmbedBtn" style="margin-top:10px;">Copy Embed Snippet</button>
        </div>
      </div>
    </section>

    <footer>
      <div>Sector narratives, corporate SOL/BTC treasuries &amp; market data <a href="https://www.coingecko.com/en/api" target="_blank" rel="noopener">Powered by CoinGecko API</a> · Live Solana TPS &amp; epoch verified via Solana Mainnet RPC.</div>
      <div><a href="/api/story" target="_blank">Story JSON</a> · <a href="/embed/narrative-chart.svg" target="_blank">Live SVG</a> · <a href="/health" target="_blank">Health</a></div>
    </footer>
  </div>

  <script>
    function fmtUsd(n) {
      if (!n || !isFinite(n)) return "—";
      if (n >= 1e9) return "$" + (n / 1e9).toFixed(2) + "B";
      if (n >= 1e6) return "$" + (n / 1e6).toFixed(1) + "M";
      return "$" + Number(n).toLocaleString();
    }

    async function load() {
      const d = await (await fetch("/api/story")).json();
      document.getElementById("kpis").innerHTML =
        "<div class='kpi'><div class='kpi-k'>Public SOL Treasuries</div><div class='kpi-v' style='color:#bef264;'>" + fmtUsd(d.treasurySummary.solTotalValueUsd) + "</div><div style='font-size:12px;color:#94a3b8;'>" + d.treasurySummary.solTotalHoldings.toLocaleString() + " SOL (" + d.treasurySummary.solMarketCapDominancePct + "% cap)</div></div>" +
        "<div class='kpi'><div class='kpi-k'>SOL Spot Price (CoinGecko)</div><div class='kpi-v'>$" + Number(d.solPriceUsd).toFixed(2) + "</div><div style='font-size:12px;color:" + (d.solChange24hPct >= 0 ? "#4ade80" : "#fb7185") + "'>" + (d.solChange24hPct >= 0 ? "+" : "") + d.solChange24hPct + "% (24h)</div></div>" +
        "<div class='kpi'><div class='kpi-k'>Solana Mainnet TPS</div><div class='kpi-v' style='color:#38bdf8;'>" + (d.chainPulse.avgTps ? d.chainPulse.avgTps.toLocaleString() : "Live") + "</div><div style='font-size:12px;color:#94a3b8;'>Epoch #" + (d.chainPulse.epoch ?? "—") + " (" + (d.chainPulse.epochProgressPct ?? "—") + "%)</div></div>" +
        "<div class='kpi'><div class='kpi-k'>Top Rotating Sector</div><div class='kpi-v' style='font-size:17px;color:#4ade80;'>" + (d.sectors[0]?.name || "Live") + "</div><div style='font-size:12px;color:#94a3b8;'>" + (d.sectors[0] ? (d.sectors[0].change24hPct >= 0 ? "+" : "") + d.sectors[0].change24hPct + "% 24h" : "") + "</div></div>";

      document.getElementById("mdBrief").textContent = d.editorialMarkdown;

      document.getElementById("solTreasBody").innerHTML = (d.solCompanies || []).map(c =>
        "<tr><td><strong>" + c.name + "</strong></td><td><code>" + c.symbol + "</code></td><td>" + c.country + "</td><td>" + Math.round(c.holdings).toLocaleString() + " SOL</td><td class='pos'>" + fmtUsd(c.currentValueUsd) + "</td><td>" + (c.entryValueUsd > 0 ? fmtUsd(c.entryValueUsd) : "Undisclosed") + "</td><td><span class='pill " + c.riskTier + "'>" + (c.cushionBeforeLossPct !== null ? c.cushionBeforeLossPct + "% cushion" : c.riskTier.replace(/_/g," ")) + "</span></td></tr>"
      ).join("");

      document.getElementById("sectorBody").innerHTML = (d.sectors || []).map(s =>
        "<tr><td><strong>" + s.name + "</strong></td><td>" + fmtUsd(s.marketCapUsd) + "</td><td>" + fmtUsd(s.volume24hUsd) + "</td><td class='" + (s.change24hPct >= 0 ? "pos" : "neg") + "'>" + (s.change24hPct >= 0 ? "+" : "") + s.change24hPct + "%</td><td><span class='pill " + s.momentumTag + "'>" + s.momentumTag.replace(/_/g," ") + "</span></td></tr>"
      ).join("");
    }

    document.getElementById("copyMdBtn").addEventListener("click", () => {
      navigator.clipboard.writeText(document.getElementById("mdBrief").textContent);
      document.getElementById("copyMdBtn").textContent = "Copied!";
      setTimeout(() => (document.getElementById("copyMdBtn").textContent = "Copy Markdown Brief"), 1800);
    });
    document.getElementById("copyEmbedBtn").addEventListener("click", () => {
      navigator.clipboard.writeText(document.getElementById("embedSnippet").textContent);
      document.getElementById("copyEmbedBtn").textContent = "Copied!";
      setTimeout(() => (document.getElementById("copyEmbedBtn").textContent = "Copy Embed Snippet"), 1800);
    });
    load();
  </script>
</body>
</html>`;
}
