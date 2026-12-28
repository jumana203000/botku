// Proxy CORS untuk inference.freepi.ai — deploy sebagai Cloudflare Worker
// Cara: dash.cloudflare.com → Workers & Pages → Create → Worker → paste file ini → Deploy
// Lalu di BotKu, Base URL = https://<nama>.workers.dev/v1  (model: deepseek-v4.1-flash)

const UP = 'https://inference.freepi.ai';
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'authorization,content-type',
  'Access-Control-Max-Age': '86400'
};

export default {
  async fetch(req) {
    const u = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });

    const target = UP + u.pathname + u.search;
    const r = await fetch(target, {
      method: req.method,
      headers: req.headers,
      body: (req.method === 'GET' || req.method === 'HEAD') ? null : req.body
    });

    const out = new Response(r.body, r);
    for (const [k, v] of Object.entries(CORS)) out.headers.set(k, v);
    return out;
  }
};
