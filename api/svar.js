import { redis, KEY } from './_redis.js';

export default async function handler(req, res) {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) return res.status(500).json({ error: 'ADMIN_PASSWORD är inte satt i Vercel.' });
  if (req.headers['x-admin-password'] !== pw) return res.status(401).json({ error: 'Fel lösenord.' });
  try {
    const list = (await redis('LRANGE', KEY, 0, -1)) || [];
    const svar = list.map(s => { try { return JSON.parse(s); } catch { return null; } }).filter(Boolean);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ svar });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: e.message });
  }
}
