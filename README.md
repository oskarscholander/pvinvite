# Inbjudan – Viktoria och Pontus

Statisk sida på Vercel.

- `index.html` – inbjudan (gästlösenord `pastell`, sätts i `PASS` i filen)
- `svar.html` – svarssida för värdarna (admin-lösenord via env `ADMIN_PASSWORD`)
- `api/osa.js` – tar emot OSA, `api/svar.js` – listar svaren

## Inställning i Vercel

1. Storage → Create Database → **Upstash for Redis** (gratis) → koppla till projektet. Det sätter `KV_REST_API_URL` och `KV_REST_API_TOKEN`.
2. Settings → Environment Variables → lägg till `ADMIN_PASSWORD`.
3. Redeploy.
