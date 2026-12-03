import { redis, KEY } from './_redis.js';

const str = (v, max) => String(v ?? '').trim().slice(0, max);

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Endast POST.' });
  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const kommer = b.kommer === true;
  const svar = {
    namn: str(b.namn, 200),
    kommer,
    antal: kommer ? Math.min(20, Math.max(1, parseInt(b.antal, 10) || 1)) : 0,
    kost: kommer ? str(b.kost, 300) : '',
    halsning: str(b.halsning, 1000),
    tid: new Date().toISOString()
  };
  if (!svar.namn) return res.status(400).json({ error: 'Namn saknas.' });
  try {
    await redis('RPUSH', KEY, JSON.stringify(svar));
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Kunde inte spara svaret.' });
  }
}
