// Proxy CORS + tools (web search / baca halaman) untuk BotKu
// Deploy: https://deploy.workers.cloudflare.com/?url=https://github.com/jumana203000/botku

const UP = 'https://inference.freepi.ai';
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'authorization,content-type',
  'Access-Control-Max-Age': '86400'
};
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, 'Content-Type': 'application/json' } });

function strip(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<\/(p|div|li|h[1-6]|tr|br)>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"')
    .replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
}

async function search(q) {
  const r = await fetch('https://html.duckduckgo.com/html/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'Mozilla/5.0 (compatible; BotKu/2)' },
    body: 'q=' + encodeURIComponent(q)
  });
  const html = await r.text();
  const out = [];
  const re = /<a[^>]*class="result__a"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?(?:class="result__snippet"[^>]*>([\s\S]*?)<\/a>)?/gi;
  let m;
  while ((m = re.exec(html)) && out.length < 6) {
    let url = m[1];
    const u = new URL(url, 'https://duckduckgo.com');
    if (u.searchParams.get('uddg')) url = decodeURIComponent(u.searchParams.get('uddg'));
    out.push({ title: strip(m[2]), url, snippet: m[3] ? strip(m[3]) : '' });
  }
  return out;
}

async function readPage(url) {
  const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; BotKu/2)' }, redirect: 'follow' });
  const ct = r.headers.get('content-type') || '';
  if (!ct.includes('text/html') && !ct.includes('text/plain')) return { url, text: '(bukan halaman teks: ' + ct + ')' };
  const html = await r.text();
  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [, ''])[1];
  return { url: r.url || url, title: strip(title), text: strip(html).slice(0, 8000) };
}

export default {
  async fetch(req) {
    const u = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });

    if (u.pathname === '/tool/search') {
      let q = u.searchParams.get('q');
      if (!q && req.method === 'POST') { try { q = (await req.json()).q } catch {} }
      if (!q) return json({ error: 'q kosong' }, 400);
      try { return json({ results: await search(q) }) } catch (e) { return json({ error: String(e) }, 500) }
    }
    if (u.pathname === '/tool/fetch') {
      let url = u.searchParams.get('url');
      if (!url && req.method === 'POST') { try { url = (await req.json()).url } catch {} }
      if (!url) return json({ error: 'url kosong' }, 400);
      try { return json(await readPage(url)) } catch (e) { return json({ error: String(e) }, 500) }
    }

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
