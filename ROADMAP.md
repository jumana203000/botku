# BotKu — Roadmap

## Tahap 1 (SELESAI)
- App 1 file di GitHub Pages: bikin bot, chat, memori otomatis, preset provider
- Proxy CORS via Cloudflare Worker (`worker.js`) → inference.freepi.ai
- Model: deepseek-v4.1-flash

## Tahap 2 — akun & cloud
- 2A: Login (email) + sync bot/chat ke cloud, bisa dibuka dari HP & laptop
- 2B: API key disimpan di server (bukan browser), rate limit per user
- 2C: Routine/jadwal (cron) — bot kirim pesan otomatis
- 2D: Tools (web search, baca link)

### Pilihan stack
| Opsi | Butuh | Catatan |
|---|---|---|
| A. Supabase + Vercel | daftar 2 akun gratis | paling lengkap: auth, DB, cron, storage |
| B. Cloudflare Workers + KV | akun CF udah ada | 1 platform, deploy 1 klik, cron built-in |
| C. GitHub Gist sync | akun GitHub udah ada | paling cepat, tanpa server; login = token GitHub |
