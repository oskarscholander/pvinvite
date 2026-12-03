// Minimal Upstash Redis REST client (no dependencies).
// Works with the env vars set by Vercel's Upstash Redis integration (KV_* or UPSTASH_*).
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

export const KEY = 'osa:svar';

export async function redis(...command) {
  if (!URL_ || !TOKEN) throw new Error('Databasen är inte kopplad (saknar KV_REST_API_URL/KV_REST_API_TOKEN).');
  const r = await fetch(URL_, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command)
  });
  const j = await r.json();
  if (!r.ok || j.error) throw new Error(j.error || `Redis ${r.status}`);
  return j.result;
}
