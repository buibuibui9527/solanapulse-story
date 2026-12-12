import { SectorNarrative } from "./analytics";

function esc(s: string): string {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/**
 * Generates a live, self-updating SVG chart writers can embed directly in Substack,
 * GitHub READMEs, Notion, or blogs via <img src=".../embed/narrative-chart.svg" />.
 */
export function renderNarrativeSvgChart(sectors: SectorNarrative[], solTotalUsd: number, solDomPct: number): string {
  const top = sectors.slice(0, 6);
  const maxAbs = Math.max(2, ...top.map((s) => Math.abs(s.change24hPct)));

  const rows = top
    .map((s, i) => {
      const y = 92 + i * 44;
      const pct = s.change24hPct;
      const barW = Math.max(8, Math.round((Math.abs(pct) / maxAbs) * 260));
      const color = pct >= 0 ? "#22c55e" : "#f43f5e";
      const label = s.name.length > 26 ? s.name.slice(0, 25) + "…" : s.name;
      return `
        <text x="28" y="${y + 16}" fill="#e2e8f0" font-size="13.5" font-weight="700" font-family="system-ui,sans-serif">${esc(label)}</text>
        <rect x="245" y="${y + 2}" width="${barW}" height="18" rx="5" fill="${color}" opacity="0.9"/>
        <text x="${255 + barW}" y="${y + 16}" fill="${color}" font-size="13" font-weight="800" font-family="system-ui,sans-serif">${pct >= 0 ? "+" : ""}${pct}% ($${(s.marketCapUsd / 1e9).toFixed(1)}B)</text>
      `;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="680" height="390" viewBox="0 0 680 390">
  <rect width="680" height="390" rx="16" fill="#090f1e" stroke="#1e293b" stroke-width="2"/>
  <text x="28" y="38" fill="#f8fafc" font-size="19" font-weight="900" font-family="system-ui,sans-serif">Solana &amp; Crypto Narrative Rotation (Live 24h)</text>
  <text x="28" y="60" fill="#94a3b8" font-size="12.5" font-family="system-ui,sans-serif">Public SOL Treasuries: $${(solTotalUsd / 1e9).toFixed(2)}B (${solDomPct}% of SOL Cap) · Auto-Updated Live</text>
  ${rows}
  <line x1="28" y1="356" x2="652" y2="356" stroke="#1e293b" stroke-width="1"/>
  <text x="28" y="376" fill="#bef264" font-size="11.5" font-weight="700" font-family="system-ui,sans-serif">Powered by CoinGecko API (coingecko.com/en/api) · SolanaPulse Story Embed</text>
</svg>`;
}
