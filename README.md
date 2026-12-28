# BotKu — bikin bot AI sendiri, jalan di GitHub Pages

App 1 file (index.html) — nggak butuh server, nggak butuh build, nggak butuh login.

## Fitur
- Bikin banyak bot: nama, emoji, instruksi (kepribadian), model sendiri-sendiri
- Chat per bot, riwayat tersimpan di browser (localStorage)
- Ingatan otomatis: tiap 6 pesan, bot merangkum fakta soal lu & nyimpen ke memori bot
- API key + base URL OpenAI-compatible (OpenAI / Groq / OpenRouter / endpoint lain)
- Tampilan responsif (HP juga enak)

## Deploy ke GitHub Pages (2 menit)
1. Bikin repo baru di GitHub, mis. `botku` (public).
2. Upload `index.html` + `README.md`.
3. Repo → Settings → Pages → Source: `Deploy from a branch` → Branch: `main` / folder `/ (root)` → Save.
4. Tunggu 1 menit → buka `https://USERNAME.github.io/botku/`.

## Pakai
1. Buka app-nya → ⚙️ API → isi API key + base URL + model.
   - OpenAI: `https://api.openai.com/v1`, model `gpt-4o-mini`
   - Groq: `https://api.groq.com/openai/v1`, model `llama-3.3-70b-versatile`
   - OpenRouter: `https://openrouter.ai/api/v1`
2. + Bot baru → isi instruksi → chat.

## Catatan keamanan
API key disimpan di localStorage browser lu dan dikirim langsung ke API yang lu isi — nggak lewat server lain.
JANGAN taruh API key di dalam repo. Kalau mau dipakai orang banyak, pakai backend kecil (Vercel/Cloudflare) buat nyimpen key.

## Bedanya sama Freepi Bots
BotKu itu versi client-side: 1 browser, 1 user. Freepi punya server, akun, memori lintas chat, jadwal (cron), tools (browser, shell), dan banyak bot dalam satu space. Itu semua butuh backend + DB.
