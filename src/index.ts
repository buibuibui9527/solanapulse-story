import { buildStoryBundle } from "./analytics";
import { renderNarrativeSvgChart } from "./embed";
import { renderStoryHtml } from "./ui";

export interface Env {
  COINGECKO_API_KEY?: string;
  SOLANA_RPC_PRIMARY?: string;
  SOLANA_RPC_FALLBACK?: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const baseUrl = `${url.protocol}//${url.host}`;
    const rpcs = [
      env.SOLANA_RPC_PRIMARY || "https://solana-rpc.publicnode.com",
      env.SOLANA_RPC_FALLBACK || "https://solana.drpc.org",
    ];

    if (url.pathname === "/health") {
      return new Response(
        JSON.stringify({ ok: true, service: "solanapulse-story", version: "1.0.0", attribution: "Powered by CoinGecko API" }),
        { status: 200, headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" } }
      );
    }

    if (url.pathname === "/api/story") {
      const bundle = await buildStoryBundle(rpcs, env.COINGECKO_API_KEY);
      return new Response(JSON.stringify(bundle, null, 2), {
        status: 200,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Access-Control-Allow-Origin": "*",
          "Cache-Control": "public, max-age=60",
        },
      });
    }

    if (url.pathname === "/embed/narrative-chart.svg") {
      const bundle = await buildStoryBundle(rpcs, env.COINGECKO_API_KEY);
      const svg = renderNarrativeSvgChart(
        bundle.sectors,
        bundle.treasurySummary.solTotalValueUsd,
        bundle.treasurySummary.solMarketCapDominancePct
      );
      return new Response(svg, {
        status: 200,
        headers: {
          "Content-Type": "image/svg+xml; charset=utf-8",
          "Access-Control-Allow-Origin": "*",
          "Cache-Control": "public, max-age=120",
        },
      });
    }

    if (url.pathname === "/demo") {
      return new Response(
        `<!doctype html><html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>SolanaPulse Story — Live Demo</title><style>body{background:#070b14;color:#f8fafc;font-family:system-ui,sans-serif;margin:0;padding:28px;display:flex;flex-direction:column;align-items:center}video{max-width:960px;width:100%;border-radius:16px;border:1px solid rgba(148,163,184,.3)}a{color:#38bdf8;font-weight:700}</style></head><body><h1>SolanaPulse Story — Live Demo</h1><p style="color:#94a3b8;margin-bottom:16px">Solana Narrative Rotation, Corporate SOL Treasuries &amp; Embeddable Live SVG Charts · <a href="https://www.coingecko.com/en/api" target="_blank">Powered by CoinGecko API</a></p><video controls autoplay muted playsinline src="https://raw.githubusercontent.com/buibuibui9527/solanapulse-story/main/docs/solanapulse_demo.mp4"></video><p style="margin-top:18px"><a href="/">Open Live Dashboard &rarr;</a> &nbsp;|&nbsp; <a href="https://github.com/buibuibui9527/solanapulse-story" target="_blank">GitHub Repo &rarr;</a></p></body></html>`,
        { status: 200, headers: { "Content-Type": "text/html; charset=utf-8" } }
      );
    }

    return new Response(renderStoryHtml(baseUrl), {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=60" },
    });
  },
};
